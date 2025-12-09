window.RK = window.RK || {};
(function(RK){
  const state = {
    canvas: null,
    ctx: null,
    width: 0,
    height: 0,
    map: [],
    trackPath: [],
    waypoints: [],
    items: [],
    player: null,
    opponents: [],
    camera: {
      x: 0, y: 0, angle: 0, distanceBehind: 1.7
    },
    race: {
      lap: 1,
      lapTime: 0,
      totalTime: 0,
      finished: false,
      wasNearStart: false,
      startLine: { x1: 0, y1: 0, x2: 0, y2: 0 },
      position: 1
    },
    hudItemName: null
  };
  RK.state = state;
})(window.RK);
