window.RK = window.RK || {};
(function(RK){
  const MathUtil = {
    clamp(v, min, max) {
      return v < min ? min : (v > max ? max : v);
    },
    wrapAngle(a) {
      return Math.atan2(Math.sin(a), Math.cos(a));
    },
    lerp(a, b, t) {
      return a + (b - a) * t;
    }
  };
  RK.math = MathUtil;
})(window.RK);
