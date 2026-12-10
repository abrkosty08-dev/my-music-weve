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
  var wave = readWaveConfig();

  function readWaveConfig() {
    try {
      var value = JSON.parse(localStorage.getItem('myWaveConfig') || '{}');
      return {
        speed: Math.max(0.25, Math.min(3, Number(value.speed) || 1)),
        color: /^#[0-9a-f]{6}$/i.test(value.color || '') ? value.color : '#ffffff'
      };
    } catch (error) {
      return { speed: 1, color: '#ffffff' };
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
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(mainArea.clientHeight));
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    canvas.style.flexBasis = height + 'px';
    canvas.style.marginBottom = (-height) + 'px';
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
          trail: 3 + Math.random() * 9
        };
      });
    } else {
      particles.forEach(function (p) {
        p.x = Math.min(width, p.x);
        p.y = Math.min(height, p.y);
      });
    }
  }

  function draw(timestamp) {
    if (!enabled || document.hidden) {
      rafId = 0;
      return;
    }
    if (!lastFrame) lastFrame = timestamp;
    var delta = Math.min(2, (timestamp - lastFrame) / 16.67 || 1);
    lastFrame = timestamp;

    ctx.clearRect(0, 0, width, height);
    wave = readWaveConfig();
    var rgb = colorChannels(wave.color);
    var motion = reducedMotion ? 0 : wave.speed;

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.x += p.speed * wave.speed * delta;
      p.phase += 0.012 * wave.speed * delta;

      var driftY = Math.sin(p.x * p.frequency + p.phase) * p.amplitude;
      var y = p.y + driftY;
      if (p.x > width + 18) {
        p.x = -12 - Math.random() * 35;
        p.y = Math.random() * height;
        p.phase = Math.random() * Math.PI * 2;
      }

      var alpha = p.alpha * (0.72 + (Math.sin(p.phase) + 1) * 0.14);
      ctx.beginPath();
      ctx.moveTo(p.x - p.trail * (0.6 + motion * 0.08), y);
      ctx.lineTo(p.x, y - 0.2);
      ctx.strokeStyle = 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',' + (alpha * 0.28) + ')';
      ctx.lineWidth = Math.max(0.5, p.size * 0.65);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(p.x, y, p.size, 0, Math.PI * 2);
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

  if ('ResizeObserver' in window) {
    new ResizeObserver(resize).observe(mainArea);
  }
  window.addEventListener('resize', resize, { passive: true });
  mainArea.addEventListener('scroll', function () {
    // The sticky overlay remains pinned to the visible My Wave area while its content scrolls.
  }, { passive: true });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop();
    else start();
  });

  resize();
  var saved = false;
  try {
    var settings = JSON.parse(localStorage.getItem('musicWaveServiceSettings') || '{}');
    saved = settings.waveParticles === true;
  } catch (error) {}
  setEnabled(saved);

  window.MusicWaveParticles = {
    setEnabled: setEnabled,
    isEnabled: function () { return enabled; }
  };
})();