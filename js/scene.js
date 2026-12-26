/* ============================================================================
   js/scene.js — Realistic 3D 360° Panorama Controller & Hotspot Projector
   Uses TRUE spherical 3D A-Frame <a-sky> WebGL on BOTH http(s):// AND file://
   (via inline base64 data URIs in data/panoramas-inline.js to avoid CORS taint).
   Adds realistic fov=68 perspective, smooth wheel zoom, drag inertia/damping,
   and exact world-space camera projection so hotspots stay locked onto objects.
   Falls back cleanly to a 2D equirectangular pan view ONLY if A-Frame fails
   to load offline or WebGL is unavailable.
   ============================================================================ */
(function () {
  'use strict';

  var DEG = Math.PI / 180;
  var RADIUS = 10;

  var sceneEl = null;
  var skyEl = null;
  var cameraEl = null;
  var stageEl = null;
  var dragSurface = null;
  var fallbackWrap = null;
  var fallbackTrack = null;
  var fallbackImgs = [];
  var aframeWrap = null;
  var angleChip = null;
  var angleChipVal = null;

  var ASSET_MAP = {
    'assets/images/kitchen-disney.jpg': '#pano-disney',
    'assets/images/kitchen-ghibli.jpg': '#pano-ghibli',
    'assets/images/kitchen-cartoon.jpg': '#pano-cartoon'
  };

  var useFallback = false;
  var yaw = 0;            // degrees; 0 = center (u = 0.5), +90 = left, -90 = right
  var pitch = -4;         // degrees; clamped [-48, 48]
  var targetYaw = 0;
  var targetPitch = -4;
  var velYaw = 0;
  var velPitch = 0;
  var fov = 68;           // realistic room FOV (no fisheye stretch)
  var targetFov = 68;
  var isDragging = false;
  var lastX = 0;
  var lastY = 0;
  var hasInteracted = false;
  var hasVerifiedVisibleWebGL = false;
  var currentSrc = '';

  var hotspots = [];      // array of { id, u, v, el }
  var onFirstInteract = null;
  var onViewChange = null;
  var onZoomChange = null;
  var BASE_FOV = 68;
  var pointers = {};      // active pointers, for pinch-to-zoom
  var pinchStartDist = 0;
  var pinchStartZoom = 1;

  // Convert normalized equirectangular (u, v) into 3D point matching <a-sky rotation="0 -90 0">
  function uvToWorld(u, v) {
    var phi = u * 2 * Math.PI;
    var theta = v * Math.PI;
    var sinTheta = Math.sin(theta);
    return {
      x: -RADIUS * Math.sin(phi) * sinTheta,
      y: RADIUS * Math.cos(theta),
      z: RADIUS * Math.cos(phi) * sinTheta
    };
  }

  function wrapYaw(deg) {
    var a = deg % 360;
    if (a > 180) a -= 360;
    if (a < -180) a += 360;
    return a;
  }

  function clampPitch(deg) {
    return Math.max(-48, Math.min(48, deg));
  }

  function clampFov(deg) {
    // 25° ≈ 3× magnification for low-vision players; 82° is a slight zoom-out
    return Math.max(25, Math.min(82, deg));
  }

  // Zoom factor ↔ field of view (1× = 68°, 2× shows half the width, etc.)
  function zoomToFov(z) {
    return 2 * Math.atan(Math.tan(BASE_FOV / 2 * DEG) / z) / DEG;
  }
  function fovToZoom(f) {
    return Math.tan(BASE_FOV / 2 * DEG) / Math.tan(f / 2 * DEG);
  }
  function setTargetFov(f, instant) {
    targetFov = clampFov(f);
    if (instant || isReducedMotion()) { fov = targetFov; applyCamera(); }
    if (typeof onZoomChange === 'function') onZoomChange(fovToZoom(targetFov));
  }

  function shortestAngleDelta(fromDeg, toDeg) {
    var diff = (toDeg - fromDeg) % 360;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    return diff;
  }

  function isReducedMotion() {
    return document.documentElement.getAttribute('data-reduced-motion') === 'true';
  }

  function markInteracted() {
    if (!hasInteracted) {
      hasInteracted = true;
      if (typeof onFirstInteract === 'function') onFirstInteract();
    }
  }

  function updateAngleBadge() {
    var target = angleChipVal || angleChip;
    if (!target) return;
    var display = Math.round((((-yaw) % 360) + 360) % 360);
    target.textContent = display + '°';
  }

  function applyCamera() {
    if (stageEl) stageEl.style.setProperty('--view-zoom', fovToZoom(fov).toFixed(3));
    if (!useFallback && cameraEl && cameraEl.object3D) {
      cameraEl.object3D.rotation.order = 'YXZ';
      cameraEl.object3D.rotation.y = yaw * DEG;
      cameraEl.object3D.rotation.x = pitch * DEG;
      cameraEl.object3D.rotation.z = 0;
      cameraEl.object3D.updateMatrixWorld(true);

      var cam = cameraEl.getObject3D('camera');
      if (cam && Math.abs(cam.fov - fov) > 0.05) {
        cam.fov = fov;
        cam.updateProjectionMatrix();
      }
    }

    if (useFallback && fallbackTrack && fallbackImgs[0]) {
      var zoomScale = 68 / fov;
      fallbackTrack.style.height = (132 * zoomScale).toFixed(1) + '%';
      var imgW = fallbackImgs[0].getBoundingClientRect().width || 1;
      var stageW = stageEl.clientWidth || 1;
      var stageH = stageEl.clientHeight || 1;
      var uCenter = ((0.5 - yaw / 360) % 1 + 1) % 1;
      var centerPx = imgW + uCenter * imgW;
      var tx = stageW / 2 - centerPx;
      var trackH = fallbackTrack.getBoundingClientRect().height || stageH;
      var maxShift = Math.max(0, (trackH - stageH) / 2);
      var tyPct = -50 + (pitch / 48) * (maxShift / trackH) * 100;
      fallbackTrack.style.transform = 'translate3d(' + tx.toFixed(1) + 'px, ' + tyPct.toFixed(2) + '%, 0)';
    }

    updateHotspotPositions();
    updateAngleBadge();
    if (typeof onViewChange === 'function') onViewChange(yaw, pitch);
  }

  function updateHotspotPositions() {
    if (!stageEl || !hotspots.length) return;
    var w = stageEl.clientWidth;
    var h = stageEl.clientHeight;
    if (!w || !h) return;

    if (!useFallback && cameraEl && window.THREE) {
      var cam = cameraEl.getObject3D('camera');
      if (!cam) return;
      cameraEl.object3D.updateMatrixWorld(true);
      cam.updateMatrixWorld(true);
      var vec = new window.THREE.Vector3();
      var forward = new window.THREE.Vector3();
      cam.getWorldDirection(forward);

      for (var i = 0; i < hotspots.length; i++) {
        var hs = hotspots[i];
        var pt = uvToWorld(hs.u, hs.v);
        vec.set(pt.x, pt.y, pt.z);

        var dir = vec.clone().normalize();
        if (dir.dot(forward) <= 0.12) {
          hs.el.setAttribute('data-visible', 'false');
          continue;
        }

        vec.project(cam);
        var sx = (vec.x * 0.5 + 0.5) * 100;
        var sy = (-vec.y * 0.5 + 0.5) * 100;
        var inView = sx >= -4 && sx <= 104 && sy >= -4 && sy <= 104 && vec.z < 1;
        hs.el.setAttribute('data-visible', inView ? 'true' : 'false');
        if (inView) {
          hs.el.style.left = sx.toFixed(2) + '%';
          hs.el.style.top = sy.toFixed(2) + '%';
        }
      }
      return;
    }

    if (useFallback && fallbackImgs[0]) {
      var imgW = fallbackImgs[0].getBoundingClientRect().width;
      var trackH = fallbackTrack.getBoundingClientRect().height;
      if (!imgW || !trackH) return;
      var uCenter = ((0.5 - yaw / 360) % 1 + 1) % 1;
      var maxShift = Math.max(0, (trackH - h) / 2);
      var trackTop = (h - trackH) / 2 + (pitch / 48) * maxShift;

      for (var j = 0; j < hotspots.length; j++) {
        var fhs = hotspots[j];
        var du = fhs.u - uCenter;
        if (du > 0.5) du -= 1;
        if (du < -0.5) du += 1;
        var px = w / 2 + du * imgW;
        var py = trackTop + fhs.v * trackH;
        var vis = px >= -24 && px <= w + 24 && py >= -24 && py <= h + 24;
        fhs.el.setAttribute('data-visible', vis ? 'true' : 'false');
        if (vis) {
          fhs.el.style.left = px.toFixed(1) + 'px';
          fhs.el.style.top = py.toFixed(1) + 'px';
        }
      }
    }
  }

  function animateLoop() {
    if (!stageEl || stageEl.offsetParent === null) {
      requestAnimationFrame(animateLoop);
      return;
    }

    var rm = isReducedMotion();
    var factor = rm ? 1 : 0.16;

    // Gentle drag inertia after pointer release
    if (!isDragging && !rm && (Math.abs(velYaw) > 0.02 || Math.abs(velPitch) > 0.02)) {
      targetYaw = wrapYaw(targetYaw + velYaw);
      targetPitch = clampPitch(targetPitch + velPitch);
      velYaw *= 0.88;
      velPitch *= 0.88;
    }

    var dy = shortestAngleDelta(yaw, targetYaw);
    var dp = targetPitch - pitch;
    var df = targetFov - fov;

    yaw = Math.abs(dy) > 0.03 ? wrapYaw(yaw + dy * factor) : wrapYaw(targetYaw);
    pitch = Math.abs(dp) > 0.03 ? clampPitch(pitch + dp * factor) : clampPitch(targetPitch);
    fov = Math.abs(df) > 0.05 ? clampFov(fov + df * factor) : clampFov(targetFov);

    applyCamera();
    requestAnimationFrame(animateLoop);
  }

  function activateFallback() {
    if (useFallback) return;
    useFallback = true;
    if (aframeWrap) aframeWrap.hidden = true;
    if (fallbackWrap) fallbackWrap.hidden = false;
    if (currentSrc) setPanorama(currentSrc);
    applyCamera();
  }

  function hasValidWebGLTexture() {
    try {
      if (!sceneEl || !sceneEl.renderer) return false;
      var gl = sceneEl.renderer.getContext();
      if (!gl || gl.isContextLost()) return false;
      if (!skyEl) return false;
      var mesh = skyEl.getObject3D('mesh');
      if (!mesh || !mesh.material || !mesh.material.map || !mesh.material.map.image) return false;
      return mesh.material.map.image.width > 0;
    } catch (e) {
      return false;
    }
  }

  function hydrateInlineAssets() {
    if (!window.PANORAMA_DATA_URIS) return;
    Object.keys(ASSET_MAP).forEach(function (src) {
      var imgEl = document.querySelector(ASSET_MAP[src]);
      if (imgEl && window.PANORAMA_DATA_URIS[src]) {
        imgEl.removeAttribute('crossorigin');
        imgEl.src = window.PANORAMA_DATA_URIS[src];
      }
    });
  }

  function setPanorama(src) {
    currentSrc = src;
    for (var i = 0; i < fallbackImgs.length; i++) {
      if (fallbackImgs[i]) fallbackImgs[i].src = src;
    }
    if (useFallback) return;
    if (skyEl) {
      var target = (window.location.protocol === 'file:' && window.PANORAMA_DATA_URIS && window.PANORAMA_DATA_URIS[src])
        ? (ASSET_MAP[src] || window.PANORAMA_DATA_URIS[src])
        : (ASSET_MAP[src] || src);
      skyEl.setAttribute('src', target);
      skyEl.setAttribute('material', 'src', target);
      try {
        var mesh = skyEl.getObject3D('mesh');
        if (mesh && mesh.material) mesh.material.needsUpdate = true;
      } catch (e) {}
    }
  }

  function panBy(deltaYaw, deltaPitch) {
    markInteracted();
    velYaw = 0; velPitch = 0;
    targetYaw = wrapYaw(targetYaw + deltaYaw);
    if (typeof deltaPitch === 'number') targetPitch = clampPitch(targetPitch + deltaPitch);
    if (isReducedMotion()) {
      yaw = targetYaw;
      pitch = targetPitch;
    }
  }

  function lookAtUV(u, v, instant) {
    velYaw = 0; velPitch = 0;
    targetYaw = wrapYaw((0.5 - u) * 360);
    targetPitch = clampPitch((0.5 - v) * 90);
    if (instant || isReducedMotion()) {
      yaw = targetYaw;
      pitch = targetPitch;
      applyCamera();
    }
  }

  function setView(nextYaw, nextPitch, instant) {
    velYaw = 0; velPitch = 0;
    targetYaw = wrapYaw(nextYaw);
    targetPitch = clampPitch(nextPitch);
    if (instant || isReducedMotion()) {
      yaw = targetYaw;
      pitch = targetPitch;
      applyCamera();
    }
  }

  function setHotspots(list) {
    hotspots = list || [];
    updateHotspotPositions();
  }

  function bindPointerAndWheel() {
    function pinchDistance() {
      var ids = Object.keys(pointers);
      if (ids.length < 2) return 0;
      var a = pointers[ids[0]], b = pointers[ids[1]];
      return Math.hypot(a.x - b.x, a.y - b.y);
    }
    dragSurface.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (Object.keys(pointers).length === 2) {
        // second finger down: switch from dragging to pinch-zoom
        pinchStartDist = pinchDistance() || 1;
        pinchStartZoom = fovToZoom(targetFov);
        isDragging = false;
        try { dragSurface.setPointerCapture(e.pointerId); } catch (err) {}
        return;
      }
      isDragging = true;
      velYaw = 0; velPitch = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      dragSurface.classList.add('is-dragging');
      dragSurface.setPointerCapture(e.pointerId);
      markInteracted();
    });

    dragSurface.addEventListener('pointermove', function (e) {
      if (pointers[e.pointerId]) pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (Object.keys(pointers).length >= 2) {
        var d = pinchDistance();
        if (d > 0) setTargetFov(zoomToFov(Math.max(0.8, Math.min(3, pinchStartZoom * d / pinchStartDist))), true);
        return;
      }
      if (!isDragging) return;
      var dx = e.clientX - lastX;
      var dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      // when zoomed in, the same finger movement turns the view less, so it stays controllable
      var sens = fov / BASE_FOV;
      var stepYaw = dx * 0.22 * sens;
      var stepPitch = dy * 0.16 * sens;
      velYaw = stepYaw * 0.5;
      velPitch = stepPitch * 0.5;
      targetYaw = wrapYaw(targetYaw + stepYaw);
      targetPitch = clampPitch(targetPitch + stepPitch);
      yaw = targetYaw;
      pitch = targetPitch;
      applyCamera();
    });

    function endDrag(e) {
      delete pointers[e.pointerId];
      if (!isDragging) return;
      isDragging = false;
      dragSurface.classList.remove('is-dragging');
      if (e.pointerId !== undefined && dragSurface.hasPointerCapture(e.pointerId)) {
        dragSurface.releasePointerCapture(e.pointerId);
      }
    }
    dragSurface.addEventListener('pointerup', endDrag);
    dragSurface.addEventListener('pointercancel', endDrag);

    // Smooth mouse-wheel zoom inside the 360° kitchen
    dragSurface.addEventListener('wheel', function (e) {
      if (e.ctrlKey) return;
      e.preventDefault();
      markInteracted();
      setTargetFov(targetFov + e.deltaY * 0.035 * (targetFov / BASE_FOV));
    }, { passive: false });

    window.addEventListener('resize', applyCamera);
  }

  function init(options) {
    onFirstInteract = options && options.onFirstInteract;
    onViewChange = options && options.onViewChange;
    onZoomChange = options && options.onZoomChange;
    stageEl = document.getElementById('kitchen-stage');
    dragSurface = document.getElementById('drag-surface');
    aframeWrap = document.getElementById('aframe-wrap');
    sceneEl = document.getElementById('kitchen-scene');
    skyEl = document.getElementById('kitchen-sky');
    cameraEl = document.getElementById('main-camera');
    fallbackWrap = document.getElementById('fallback-pano');
    fallbackTrack = document.getElementById('fallback-pano-track');
    fallbackImgs = [
      document.getElementById('fallback-img-a'),
      document.getElementById('fallback-img-b'),
      document.getElementById('fallback-img-c')
    ];
    angleChip = document.getElementById('angle-chip');
    angleChipVal = document.getElementById('angle-chip-val');

    bindPointerAndWheel();

    // Feed inline base64 data URIs on file:// so TRUE 3D A-Frame WebGL runs even when double-clicking!
    var isFile = window.location.protocol === 'file:';
    var hasInline = !!window.PANORAMA_DATA_URIS;
    if (isFile && hasInline) {
      hydrateInlineAssets();
    }

    if (typeof window.AFRAME === 'undefined' || (isFile && !hasInline)) {
      activateFallback();
    } else if (skyEl) {
      skyEl.addEventListener('materialtextureerror', activateFallback);
      var verifyScene = function () {
        if (!stageEl || stageEl.offsetParent === null) return;
        applyCamera();
        if (hasVerifiedVisibleWebGL) return;
        hasVerifiedVisibleWebGL = true;
        setTimeout(function () {
          if (!useFallback && stageEl && stageEl.offsetParent !== null && !hasValidWebGLTexture()) {
            activateFallback();
          }
        }, 1800);
      };
      if (sceneEl && sceneEl.hasLoaded) {
        verifyScene();
      } else if (sceneEl) {
        sceneEl.addEventListener('loaded', verifyScene, { once: true });
      }
    }

    requestAnimationFrame(animateLoop);
  }

  function refreshSize() {
    if (!stageEl || stageEl.offsetParent === null) return;
    if (!useFallback && sceneEl && typeof sceneEl.resize === 'function') {
      try { sceneEl.resize(); } catch (e) {}
    }
    if (!useFallback && cameraEl && stageEl.clientWidth > 0 && stageEl.clientHeight > 0) {
      try {
        var cam = cameraEl.getObject3D('camera');
        if (cam) {
          cam.aspect = stageEl.clientWidth / stageEl.clientHeight;
          cam.updateProjectionMatrix();
        }
      } catch (e) {}
    }
    if (!useFallback && currentSrc && skyEl) {
      setPanorama(currentSrc);
    }
    if (!useFallback && !hasVerifiedVisibleWebGL && sceneEl && sceneEl.hasLoaded) {
      hasVerifiedVisibleWebGL = true;
      setTimeout(function () {
        if (!useFallback && stageEl && stageEl.offsetParent !== null && !hasValidWebGLTexture()) {
          activateFallback();
        }
      }, 1800);
    }
    applyCamera();
  }

  window.KitchenScene = {
    init: init,
    setPanorama: setPanorama,
    setHotspots: setHotspots,
    panBy: panBy,
    lookAtUV: lookAtUV,
    setView: setView,
    refreshSize: refreshSize,
    markInteracted: markInteracted,
    // Signed degrees the camera must turn to face u (positive = turn left)
    yawDeltaTo: function (u) {
      return shortestAngleDelta(yaw, wrapYaw((0.5 - u) * 360));
    },
    // Degrees the camera must tilt to face v (positive = look up)
    pitchDeltaTo: function (v) {
      return clampPitch((0.5 - v) * 90) - pitch;
    },
    // Half of the visible width/height, in degrees, at the current zoom
    viewHalfAngles: function () {
      var aspect = stageEl && stageEl.clientHeight ? stageEl.clientWidth / stageEl.clientHeight : 1.6;
      var v = fov / 2;
      return { h: Math.atan(Math.tan(v * DEG) * aspect) / DEG, v: v };
    },
    setZoom: function (z, instant) { setTargetFov(zoomToFov(Math.max(0.8, Math.min(3, z))), instant); },
    getZoom: function () { return fovToZoom(targetFov); },
    getState: function () {
      return { yaw: yaw, pitch: pitch, fov: fov, useFallback: useFallback };
    }
  };
})();
