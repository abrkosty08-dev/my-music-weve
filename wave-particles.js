(function () {
  'use strict';

  var mainArea = document.querySelector('.main-area');
  if (!mainArea) return;

  var canvas = document.createElement('canvas');
  canvas.className = 'mw-wave-particles-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.hidden = true;
  mainArea.insertBefore(canvas, mainArea.firstChild);

  var ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  var particles = [];
  var width = 1;
  var height = 1;
  var dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  var rafId = 0;
  var enabled = false;
  var lastFrame = 0;
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pointer = { x: -10000, y: -10000, active: false };
  var wave = readWaveConfig();
  var pointerRadius = wave.repelRadius;

  function readWaveConfig() {
    try {
      var value = window.MWStorage ? window.MWStorage.getJSON('myWaveConfig', {}) : JSON.parse(localStorage.getItem('myWaveConfig') || '{}');
      var savedRadius = Number(value.repelRadius);
      return {
        speed: Math.max(0.2, Math.min(3, Number(value.speed) || 1)),
        color: /^#[0-9a-f]{6}$/i.test(value.color || '') ? value.color : '#ffffff',
        repelRadius: Number.isFinite(savedRadius) ? Math.max(0, Math.min(220, savedRadius)) : 110
      };
    } catch (error) {
      return { speed: 1, color: '#ffffff', repelRadius: 110 };
    }
  }

  function colorChannels(hex) {
    var value = hex.replace('#', '');
    return {
      r: parseInt(value.slice(0, 2), 16),
      g: parseInt(value.slice(2, 4), 16),
      b: parseInt(value.slice(4, 6), 16)
    };
  }

  function resize() {
    var rect = mainArea.getBoundingClientRect();
    width = Math.max(1, Math.floor(mainArea.clientWidth));
    height = Math.max(1, Math.floor(mainArea.clientHeight));
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    // Keep the particle canvas as an absolute background layer.
    // It must not participate in the main area's flex layout.
    canvas.style.position = 'absolute';
    canvas.style.left = '0';
    canvas.style.right = '0';
    canvas.style.top = mainArea.scrollTop + 'px';
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    canvas.style.flex = 'none';
    canvas.style.margin = '0';
    canvas.style.pointerEvents = 'none';
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (!particles.length) {
      var count = Math.max(38, Math.min(92, Math.round(width * height / 14500)));
      particles = Array.from({ length: count }, function () {
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          speed: 0.35 + Math.random() * 1.15,
          size: 0.65 + Math.random() * 1.35,
          alpha: 0.2 + Math.random() * 0.48,
          phase: Math.random() * Math.PI * 2,
          amplitude: 3 + Math.random() * 13,
          frequency: 0.003 + Math.random() * 0.006,
          trail: 3 + Math.random() * 9,
          offsetX: 0,
          offsetY: 0,
          velocityX: 0,
          velocityY: 0
        };
      });
    } else {
      particles.forEach(function (p) {
        p.x = Math.min(width, p.x);
        p.y = Math.min(height, p.y);
      });
    }
  }

  function updatePointer(event) {
    var rect = canvas.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.active = pointer.x >= 0 && pointer.x <= width && pointer.y >= 0 && pointer.y <= height;
  }

  function clearPointer() {
    pointer.active = false;
    pointer.x = -10000;
    pointer.y = -10000;
  }

  function draw(timestamp) {
    rafId = 0;
    if (!enabled || document.hidden) {
      rafId = 0;
      return;
    }
    if (!lastFrame) lastFrame = timestamp;
    var delta = Math.min(2, (timestamp - lastFrame) / 16.67 || 1);
    lastFrame = timestamp;

    ctx.clearRect(0, 0, width, height);
    var rgb = colorChannels(wave.color);
    var motion = reducedMotion ? 0 : wave.speed;

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.x += p.speed * wave.speed * delta;
      p.phase += 0.012 * wave.speed * delta;

      if (p.x > width + 18) {
        p.x = -12 - Math.random() * 35;
        p.y = Math.random() * height;
        p.phase = Math.random() * Math.PI * 2;
        p.offsetX = 0;
        p.offsetY = 0;
        p.velocityX = 0;
        p.velocityY = 0;
      }

      var driftY = Math.sin(p.x * p.frequency + p.phase) * p.amplitude;
      var baseY = p.y + driftY;
      var renderX = p.x + p.offsetX;
      var renderY = baseY + p.offsetY;

      // Push nearby particles away from the mouse, just like the DNA wave interaction.
      if (pointer.active && !reducedMotion) {
        var dx = renderX - pointer.x;
        var dy = renderY - pointer.y;
        var distanceSq = dx * dx + dy * dy;
        var radiusSq = pointerRadius * pointerRadius;
        if (distanceSq < radiusSq) {
          var distance = Math.sqrt(distanceSq) || 0.001;
          var pressure = 1 - distance / pointerRadius;
          var push = pressure * 1.15 * delta;
          p.velocityX += (dx / distance) * push;
          p.velocityY += (dy / distance) * push;
        }
      }

      // A soft spring returns particles to their normal left-to-right stream.
      p.velocityX = (p.velocityX - p.offsetX * 0.035 * delta) * Math.pow(0.86, delta);
      p.velocityY = (p.velocityY - p.offsetY * 0.035 * delta) * Math.pow(0.86, delta);
      p.offsetX += p.velocityX * delta;
      p.offsetY += p.velocityY * delta;
      p.offsetX = Math.max(-pointerRadius, Math.min(pointerRadius, p.offsetX));
      p.offsetY = Math.max(-pointerRadius, Math.min(pointerRadius, p.offsetY));

      renderX = p.x + p.offsetX;
      renderY = baseY + p.offsetY;

      var alpha = p.alpha * (0.72 + (Math.sin(p.phase) + 1) * 0.14);
      ctx.beginPath();
      ctx.moveTo(renderX - p.trail * (0.6 + motion * 0.08), renderY);
      ctx.lineTo(renderX, renderY - 0.2);
      ctx.strokeStyle = 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',' + (alpha * 0.28) + ')';
      ctx.lineWidth = Math.max(0.5, p.size * 0.65);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(renderX, renderY, p.size, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',' + alpha + ')';
      ctx.fill();
    }

    if (!reducedMotion) rafId = requestAnimationFrame(draw);
  }

  function start() {
    if (!enabled || rafId || document.hidden) return;
    lastFrame = 0;
    rafId = requestAnimationFrame(draw);
  }

  function stop() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    lastFrame = 0;
    if (ctx) ctx.clearRect(0, 0, width, height);
  }

  function setEnabled(value) {
    enabled = !!value;
    canvas.hidden = !enabled;
    if (enabled) {
      resize();
      start();
    } else {
      stop();
    }
  }

  window.addEventListener('musicwave:waveconfigchange', function (event) {
    var detail = event.detail || {};
    var nextSpeed = Number(detail.speed);
    if (Number.isFinite(nextSpeed)) wave.speed = Math.max(0.2, Math.min(3, nextSpeed));
    if (/^#[0-9a-f]{6}$/i.test(detail.color || '')) wave.color = detail.color;
    var nextRadius = Number(detail.repelRadius);
    if (Number.isFinite(nextRadius)) pointerRadius = Math.max(0, Math.min(220, nextRadius));
  });

  if ('ResizeObserver' in window) {
    new ResizeObserver(resize).observe(mainArea);
  }
  window.addEventListener('resize', resize, { passive: true });
  mainArea.addEventListener('pointermove', updatePointer, { passive: true });
  mainArea.addEventListener('pointerleave', clearPointer, { passive: true });
  mainArea.addEventListener('pointercancel', clearPointer, { passive: true });
  mainArea.addEventListener('scroll', function () {
    // Cancel the scroll offset so the background particles stay over the visible My Wave page.
    canvas.style.top = mainArea.scrollTop + 'px';
  }, { passive: true });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      clearPointer();
      stop();
    } else {
      start();
    }
  });

  resize();
  var saved = false;
  try {
    var settings = window.MWStorage ? window.MWStorage.getJSON('musicWaveServiceSettings', {}) : JSON.parse(localStorage.getItem('musicWaveServiceSettings') || '{}');
    saved = settings.waveParticles === true;
  } catch (error) {}
  setEnabled(saved);

  window.MusicWaveParticles = {
    setEnabled: setEnabled,
    isEnabled: function () { return enabled; }
  };
})();