window.RK = window.RK || {};
(function(RK){
  let audioCtx = null;
  function getCtx(){
    if (!audioCtx){
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    return audioCtx;
  }

  function beep(freq, duration, type){
    const ctx = getCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || "square";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  function playBoost(){
    beep(900,0.12,"sawtooth");
    beep(1200,0.18,"square");
  }

  function playLap(){
    beep(600,0.15,"square");
    beep(900,0.15,"square");
    beep(1200,0.2,"sawtooth");
  }

  RK.audio = { playBoost, playLap };
})(window.RK);
