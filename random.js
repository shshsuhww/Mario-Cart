window.RK = window.RK || {};
(function(RK){
  let seed = 1234567;
  const Random = {
    setSeed(s){ seed = s >>> 0; },
    next(){
      let x = seed;
      x ^= x << 13;
      x ^= x >>> 17;
      x ^= x << 5;
      seed = x >>> 0;
      return seed / 0xffffffff;
    },
    range(min, max){
      return min + (max - min) * Random.next();
    }
  };
  RK.random = Random;
})(window.RK);
