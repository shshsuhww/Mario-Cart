window.RK = window.RK || {};
(function(RK){
  const { state } = RK;
  function updateCamera(){
    const cam = state.camera;
    const p = state.player;
    const behindX = p.x - Math.cos(p.angle) * cam.distanceBehind;
    const behindY = p.y - Math.sin(p.angle) * cam.distanceBehind;
    cam.x = behindX;
    cam.y = behindY;
    cam.angle = p.angle;
  }
  RK.camera = { updateCamera };
})(window.RK);
