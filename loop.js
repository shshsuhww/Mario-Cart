window.RK = window.RK || {};
(function(RK){
  function startLoop(updateFn, renderFn){
    const { timer } = RK;
    function frame(ts){
      timer.update(ts);
      updateFn(timer.delta);
      renderFn();
      requestAnimationFrame(frame);
    }
    timer.reset(performance.now());
    requestAnimationFrame(frame);
  }

  RK.loop = { startLoop };
})(window.RK);
