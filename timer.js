window.RK = window.RK || {};
(function(RK){
  const Timer = {
    lastTime: 0,
    delta: 0,
    total: 0,
    reset(now){
      Timer.lastTime = now;
      Timer.delta = 0;
      Timer.total = 0;
    },
    update(now){
      const dt = (now - Timer.lastTime) / 1000;
      Timer.delta = Math.min(dt, 0.05);
      Timer.total += Timer.delta;
      Timer.lastTime = now;
    }
  };
  RK.timer = Timer;
})(window.RK);
