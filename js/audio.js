/**
 * ============================================================================
 * WEB AUDIO API SYNTHESIZER & HAPTIC SOUND FX
 * ============================================================================
 * Zero audio file dependencies! Pure browser-synthesized micro-tones
 * for tactile cinematic UI feedback.
 */

(function () {
  const SOUND_STORAGE_KEY = 'portfolio_sound_enabled';
  let isSoundEnabled = localStorage.getItem(SOUND_STORAGE_KEY) === 'true'; // Off by default for polite UX
  let audioCtx = null;

  function initAudioContext() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  /**
   * Synthesize a subtle tactile UI click (woodblock/metallic tap)
   */
  function playClickSound() {
    if (!isSoundEnabled) return;
    try {
      initAudioContext();
      if (!audioCtx) return;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(200, audioCtx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.04);
    } catch (e) {}
  }

  /**
   * Synthesize a subtle airy whoosh for hover/transitions
   */
  function playHoverSound() {
    if (!isSoundEnabled) return;
    try {
      initAudioContext();
      if (!audioCtx) return;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(480, audioCtx.currentTime + 0.06);

      gain.gain.setValueAtTime(0.015, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.06);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.06);
    } catch (e) {}
  }

  /**
   * Synthesize a success chime on form submit or copy
   */
  function playSuccessSound() {
    if (!isSoundEnabled) return;
    try {
      initAudioContext();
      if (!audioCtx) return;

      const now = audioCtx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);

        gain.gain.setValueAtTime(0.03, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 0.25);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.25);
      });
    } catch (e) {}
  }

  /**
   * Toggle Audio On / Off
   */
  function toggleSound(btn) {
    initAudioContext();
    isSoundEnabled = !isSoundEnabled;
    localStorage.setItem(SOUND_STORAGE_KEY, isSoundEnabled ? 'true' : 'false');
    updateSoundButtonUI(btn);
    if (isSoundEnabled) {
      playSuccessSound();
    }
  }

  function updateSoundButtonUI(btn) {
    if (!btn) return;
    const textSpan = btn.querySelector('.sound-toggle-text');
    if (isSoundEnabled) {
      btn.classList.add('sound-on');
      btn.setAttribute('aria-label', 'Mute Sound FX');
      if (textSpan) textSpan.textContent = 'Audio: ON';
    } else {
      btn.classList.remove('sound-on');
      btn.setAttribute('aria-label', 'Enable Sound FX');
      if (textSpan) textSpan.textContent = 'Audio: OFF';
    }
  }

  // Global sound triggers
  window.SoundFX = {
    click: playClickSound,
    hover: playHoverSound,
    success: playSuccessSound
  };

  document.addEventListener('DOMContentLoaded', () => {
    const soundToggleBtn = document.getElementById('sound-toggle-btn');
    if (soundToggleBtn) {
      updateSoundButtonUI(soundToggleBtn);
      soundToggleBtn.addEventListener('click', () => toggleSound(soundToggleBtn));
    }

    // Attach sound triggers to interactive elements
    document.querySelectorAll('button, a, .filter-btn').forEach(el => {
      el.addEventListener('mouseenter', playHoverSound);
      el.addEventListener('click', playClickSound);
    });
  });
})();
