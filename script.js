
const canvas = document.getElementById("town");
const ctx = canvas.getContext("2d");
const startButton = document.getElementById("start");
const levelLabel = document.querySelector(".level");
const hint = document.querySelector(".hint");

const W = canvas.width;
const H = canvas.height;

const SCALE = 0.92;
const CENTER_X = 450;
const CENTER_Y = 280;

const POS = ([c, r]) => ({
  x: 450 + (c - r) * 50,
  y: 65 + (c + r) * 25
});


const levels = [
  {
    speed: 1,
    instruction: "Найди два правильных поворота",
    switches: [
      { id: "m1", pos: [2, 2] },
      { id: "c1", pos: [6, 2] }
    ],
    cars: [
      {
        id: "mint",
        color: "#8ebbb0",
        start: [0, 2],
        goal: [2, 4],
        stages: [{
          switch: "m1",
          junction: [2, 2],
          options: {
            false: [[0, 2], [1, 2], [2, 2], [3, 2], [4, 2]],
            true: [[0, 2], [1, 2], [2, 2], [2, 3], [2, 4]]
          }
        }]
      },
      {
        id: "coral",
        color: "#d98772",
        start: [7, 2],
        goal: [6, 4],
        stages: [{
          switch: "c1",
          junction: [6, 2],
          options: {
            false: [[7, 2], [6, 2], [5, 2], [4, 2], [3, 2]],
            true: [[7, 2], [6, 2], [6, 3], [6, 4]]
          }
        }]
      }
    ]
  },

  {
    speed: 1.05,
    instruction: "Три курьера. Найди правильные повороты",
    switches: [
      { id: "m1", pos: [1, 2] },
      { id: "m2", pos: [3, 3] },
      { id: "c1", pos: [6, 2] },
      { id: "c2", pos: [5, 3] },
      { id: "y1", pos: [1, 5] }
    ],
    cars: [
      {
        id: "mint",
        color: "#8ebbb0",
        start: [0, 2],
        goal: [3, 5],
        stages: [
          {
            switch: "m1",
            junction: [1, 2],
            options: {
              false: [[0, 2], [1, 2], [2, 2], [3, 2], [3, 3]],
              true: [[0, 2], [1, 2], [1, 3], [2, 3], [3, 3]]
            }
          },
          {
            switch: "m2",
            junction: [3, 3],
            options: {
              false: [[3, 3], [3, 4], [3, 5]],
              true: [[3, 3], [4, 3], [4, 4], [5, 4], [5, 5]]
            }
          }
        ]
      },
      {
        id: "coral",
        color: "#d98772",
        start: [7, 2],
        goal: [5, 5],
        stages: [
          {
            switch: "c1",
            junction: [6, 2],
            options: {
              false: [[7, 2], [6, 2], [5, 2], [5, 3]],
              true: [[7, 2], [6, 2], [6, 3], [5, 3]]
            }
          },
          {
            switch: "c2",
            junction: [5, 3],
            options: {
              false: [[5, 3], [4, 3], [4, 4], [3, 4], [3, 5]],
              true: [[5, 3], [5, 4], [5, 5]]
            }
          }
        ]
      },
      {
        id: "yellow",
        color: "#e3bf68",
        start: [0, 6],
        goal: [2, 4],
        stages: [{
          switch: "y1",
          junction: [1, 5],
          options: {
            false: [[0, 6], [1, 6], [1, 5], [2, 5], [2, 4]],
            true: [[0, 6], [1, 6], [1, 5], [1, 4], [2, 4]]
          }
        }]
      }
    ]
  },

  {
    speed: 1.1,
    instruction: "Четыре курьера. Найди правильные маршруты",
    switches: [
      { id: "m1", pos: [1, 2] },
      { id: "m2", pos: [3, 3] },
      { id: "m3", pos: [4, 4] },
      { id: "c1", pos: [6, 2] },
      { id: "c2", pos: [5, 3] },
      { id: "c3", pos: [4, 1] },
      { id: "y1", pos: [1, 5] },
      { id: "y2", pos: [1, 4] },
      { id: "g1", pos: [7, 5] },
      { id: "g2", pos: [6, 5] }
    ],
    cars: [
      {
        id: "mint",
        color: "#8ebbb0",
        start: [0, 2],
        goal: [5, 5],
        stages: [
          {
            switch: "m1",
            junction: [1, 2],
            options: {
              false: [[0, 2], [1, 2], [2, 2], [3, 2], [3, 3]],
              true: [[0, 2], [1, 2], [1, 3], [2, 3], [3, 3]]
            }
          },
          {
            switch: "m2",
            junction: [3, 3],
            options: {
              false: [[3, 3], [3, 4], [4, 4]],
              true: [[3, 3], [4, 3], [4, 4]]
            }
          },
          {
            switch: "m3",
            junction: [4, 4],
            options: {
              false: [[4, 4], [4, 5], [4, 6]],
              true: [[4, 4], [5, 4], [5, 5]]
            }
          }
        ]
      },
      {
        id: "coral",
        color: "#d98772",
        start: [7, 2],
        goal: [2, 0],
        stages: [
          {
            switch: "c1",
            junction: [6, 2],
            options: {
              false: [[7, 2], [6, 2], [5, 2], [5, 3]],
              true: [[7, 2], [6, 2], [6, 3], [5, 3]]
            }
          },
          {
            switch: "c2",
            junction: [5, 3],
            options: {
              false: [[5, 3], [4, 3], [4, 2], [4, 1]],
              true: [[5, 3], [5, 2], [4, 2], [4, 1]]
            }
          },
          {
            switch: "c3",
            junction: [4, 1],
            options: {
              false: [[4, 1], [3, 1], [2, 1], [2, 0]],
              true: [[4, 1], [4, 0], [3, 0], [3, -1]]
            }
          }
        ]
      },
      {
        id: "yellow",
        color: "#e3bf68",
        start: [0, 6],
        goal: [2, 4],
        stages: [
          {
            switch: "y1",
            junction: [1, 5],
            options: {
              false: [[0, 6], [1, 6], [1, 5], [1, 4]],
              true: [[0, 6], [1, 6], [1, 5], [2, 5], [2, 4], [1, 4]]
            }
          },
          {
            switch: "y2",
            junction: [1, 4],
            options: {
              false: [[1, 4], [2, 4]],
              true: [[1, 4], [1, 3], [2, 3], [2, 4]]
            }
          }
        ]
      },
      {
        id: "green",
        color: "#83a879",
        start: [7, 6],
        goal: [7, 4],
        stages: [
          {
            switch: "g1",
            junction: [7, 5],
            options: {
              false: [[7, 6], [7, 5], [6, 5]],
              true: [[7, 6], [6, 6], [6, 5]]
            }
          },
          {
            switch: "g2",
            junction: [6, 5],
            options: {
              false: [[6, 5], [7, 5], [7, 4]],
              true: [[6, 5], [6, 4], [7, 4]]
            }
          }
        ]
      }
    ]
  }
];


let currentLevel = 0;
let switches = {};
let cars = [];
let running = false;
let finished = false;
let animationId = null;
let lastTime = 0;
let overlay;

// =====================================
// ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// =====================================

function sameNode(a, b) {
  return a[0] === b[0] && a[1] === b[1];
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function directionAngle(a, b) {
  const p1 = POS(a);
  const p2 = POS(b);
  return Math.atan2(p2.y - p1.y, p2.x - p1.x);
}

function polygon(points, fill, stroke, width = 2) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  points.slice(1).forEach(p => ctx.lineTo(p[0], p[1]));
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();

  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

function line(points, color, width = 2) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  points.slice(1).forEach(p => ctx.lineTo(p[0], p[1]));
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
}

function shadeColor(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, ((n >> 16) & 255) - 24);
  const g = Math.max(0, ((n >> 8) & 255) - 24);
  const b = Math.max(0, (n & 255) - 24);
  return `rgb(${r},${g},${b})`;
}

// =====================================
// ЛАНДШАФТ
// =====================================

function drawGround() {
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#e0e9b5");
  bg.addColorStop(1, "#cbd99e");

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 100; i++) {
    const x = (i * 137 + 31) % W;
    const y = (i * 83 + 19) % H;

    ctx.fillStyle = i % 3 === 0
      ? "rgba(255,255,220,.24)"
      : "rgba(107,139,75,.09)";

    ctx.beginPath();
    ctx.ellipse(
      x, y,
      5 + (i % 4) * 2,
      2.5 + (i % 3),
      -.35, 0, Math.PI * 2
    );
    ctx.fill();
  }
}

// =====================================
// ДОРОГИ
// =====================================

function drawPath(nodes, color, width) {
  if (nodes.length < 2) return;

  ctx.beginPath();
  const first = POS(nodes[0]);
  ctx.moveTo(first.x, first.y);

  for (let i = 1; i < nodes.length; i++) {
    const p = POS(nodes[i]);
    ctx.lineTo(p.x, p.y);
  }

  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.stroke();
}

function getAllRoads() {
  const roads = [];

  levels[currentLevel].cars.forEach(car => {
    car.stages.forEach(stage => {
      Object.values(stage.options).forEach(path => roads.push(path));
    });
  });

  return roads;
}

function drawRoads() {
  const roads = getAllRoads();

  roads.forEach(path => drawPath(path, "#95836b", 27));
  roads.forEach(path => drawPath(path, "#cbbd9d", 20));

  roads.forEach(path => {
    for (let i = 0; i < path.length - 1; i++) {
      const a = POS(path[i]);
      const b = POS(path[i + 1]);
      const angle = Math.atan2(b.y - a.y, b.x - a.x);
      const length = Math.hypot(b.x - a.x, b.y - a.y);
      const count = Math.floor(length / 14);

      for (let j = 1; j < count; j++) {
        const t = j / count;
        const x = a.x + (b.x - a.x) * t;
        const y = a.y + (b.y - a.y) * t;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);

        ctx.fillStyle = j % 2
          ? "rgba(111,95,73,.2)"
          : "rgba(255,248,224,.4)";

        ctx.beginPath();
        ctx.ellipse(0, (j % 3 - 1) * 3, 4, 1.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  });
}

// =====================================
// ДЕРЕВЬЯ И РАСТЕНИЯ
// =====================================

function drawTree(x, y, scale = 1, pine = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.fillStyle = "rgba(67,83,49,.18)";
  ctx.beginPath();
  ctx.ellipse(4, 5, 24, 9, -.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#8b6849";
  ctx.fillRect(-4, -20, 8, 27);

  if (pine) {
    polygon([[-24,-22],[0,-68],[24,-22]], "#648b70", "#55775e", 1.5);
    polygon([[-20,-38],[0,-82],[20,-38]], "#79a17a", "#55775e", 1.5);
    polygon([[-15,-53],[0,-94],[15,-53]], "#8eaf80", "#55775e", 1.5);
  } else {
    [
      [-14,-39,19,"#8ea96c"],
      [8,-43,21,"#9db879"],
      [-2,-57,22,"#a8c27e"],
      [20,-27,15,"#91ad6f"],
      [-23,-24,15,"#a4bb78"]
    ].forEach(([cx,cy,r,color]) => {
      ctx.fillStyle = color;
      ctx.strokeStyle = "#718d5c";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
  }

  ctx.restore();
}

function drawBush(x, y, scale = 1, flowers = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.fillStyle = "rgba(65,80,46,.15)";
  ctx.beginPath();
  ctx.ellipse(0, 3, 23, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  [[-12,-5,11],[0,-10,13],[13,-4,10]].forEach(([cx,cy,r],i) => {
    ctx.fillStyle = ["#78965f","#91a96c","#829e62"][i];
    ctx.strokeStyle = "#688451";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  if (flowers) {
    [[-9,-15],[4,-19],[15,-10]].forEach(([fx,fy],i) => {
      ctx.fillStyle = i % 2 ? "#d58b83" : "#e9c36f";
      ctx.beginPath();
      ctx.arc(fx, fy, 2.5, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  ctx.restore();
}

function drawFlowers(x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  for (let i = 0; i < 7; i++) {
    const fx = -18 + i * 6;
    const fy = Math.sin(i * 1.7) * 4;

    line([[fx,fy+5],[fx,fy-3]], "#718d55", 1);

    ctx.fillStyle = ["#d77e70","#e8c76d","#b4a4c6"][i % 3];
    ctx.beginPath();
    ctx.arc(fx, fy - 4, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

// =====================================
// ДОМА
// =====================================

function drawHouse(x, y, roof, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.fillStyle = "rgba(65,75,48,.2)";
  ctx.beginPath();
  ctx.ellipse(5, 14, 43, 15, 0, 0, Math.PI * 2);
  ctx.fill();

  polygon(
    [[-34,-29],[0,-43],[36,-27],[3,-11]],
    "#c8b28c", "#80694f", 1.5
  );

  polygon(
    [[-34,-29],[3,-11],[3,30],[-34,10]],
    "#eddfc1", "#896f55", 2
  );

  polygon(
    [[3,-11],[36,-27],[36,13],[3,30]],
    "#d4bd98", "#896f55", 2
  );

  line([[-27,-25],[-27,7]], "#805d45", 3);
  line([[-5,-13],[-5,24]], "#805d45", 3);
  line([[12,-15],[12,25]], "#805d45", 3);
  line([[29,-24],[29,16]], "#805d45", 3);

  polygon(
    [[-42,-29],[-2,-61],[43,-29],[4,-7]],
    roof, "#805b48", 2.5
  );

  polygon(
    [[-42,-29],[-2,-61],[-2,-52],[-35,-25]],
    shadeColor(roof), "#805b48", 1.5
  );

  polygon(
    [[-26,-15],[-12,-9],[-12,5],[-26,-1]],
    "#91b9b9", "#765b46", 2
  );

  line([[-19,-12],[-19,2]], "#f4e8d0", 2);

  polygon(
    [[12,-9],[26,-16],[26,-2],[12,5]],
    "#a7c9c5", "#765b46", 2
  );

  line([[19,-13],[19,1]], "#f4e8d0", 2);

  polygon(
    [[8,8],[22,1],[22,25],[8,31]],
    "#805a43", "#674b3a", 1.5
  );

  ctx.fillStyle = "#e8c77d";
  ctx.beginPath();
  ctx.arc(18, 16, 1.5, 0, Math.PI * 2);
  ctx.fill();

  polygon(
    [[5,29],[24,21],[29,24],[10,33]],
    "#b69a70", "#80694f", 1
  );

  ctx.restore();
}

// =====================================
// РАССТАНОВКА ДОМИКОВ
// =====================================

function drawDeliveryHouse(carConfig) {
  const destination = POS(carConfig.goal);

  // Отдельные координаты каждого дома на каждом уровне.
  // Позиция привязана к адресу доставки и не зависит от стрелок.
  const houseLayouts = [
    // LEVEL 01
    {
      mint:  { dx: -70, dy: 42, roof: "#83aaa2" },
      coral: { dx:  70, dy: 42, roof: "#d98778" }
    },

    // LEVEL 02
    {
      mint:   { dx: -70, dy: 42,  roof: "#83aaa2" },
      coral:  { dx:  70, dy: 42,  roof: "#d98778" },
      yellow: { dx: -70, dy: -35, roof: "#d5b66f" }
    },

    // LEVEL 03
    {
      mint:   { dx: -85, dy: 45,  roof: "#83aaa2" },
      coral:  { dx:  85, dy: -20, roof: "#d98778" },
      yellow: { dx: -90, dy: 35,  roof: "#d5b66f" },
      green:  { dx:  85, dy: 40,  roof: "#719b82" }
    }
  ];

  const house = houseLayouts[currentLevel]?.[carConfig.id];
  if (!house) return;

  drawHouse(
    destination.x + house.dx,
    destination.y + house.dy,
    house.roof,
    0.78
  );
}

// =====================================
// САДЫ
// =====================================

function drawGarden(x, y, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip, 1);

  ctx.fillStyle = "#b5c58b";
  ctx.beginPath();
  ctx.ellipse(0, 0, 48, 25, -.12, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#879b68";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-35, 12);
  ctx.quadraticCurveTo(-10, -3, 8, 8);
  ctx.quadraticCurveTo(25, 16, 37, 2);
  ctx.strokeStyle = "#d9c49d";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.stroke();

  [-18, 5].forEach((bx, i) => {
    ctx.fillStyle = "#927b58";
    ctx.beginPath();
    ctx.ellipse(bx, -10, 10, 4, -.15, 0, Math.PI * 2);
    ctx.fill();

    for (let j = 0; j < 3; j++) {
      ctx.fillStyle = i ? "#829b61" : "#9aaf70";
      ctx.beginPath();
      ctx.arc(bx - 6 + j * 6, -14, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  drawBush(34, 7, 0.42, true);
  ctx.restore();
}

// =====================================
// СКАМЕЙКИ И ФОНАРИ
// =====================================

function drawBench(x, y, angle = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  ctx.fillStyle = "rgba(60,65,45,.16)";
  ctx.fillRect(-17, 5, 38, 5);

  ctx.fillStyle = "#9a6848";
  ctx.strokeStyle = "#76533e";
  ctx.lineWidth = 1.5;

  ctx.fillRect(-18, -5, 36, 7);
  ctx.strokeRect(-18, -5, 36, 7);

  ctx.fillRect(-18, -13, 36, 6);
  ctx.strokeRect(-18, -13, 36, 6);

  line([[-13,2],[-13,10]], "#76533e", 2);
  line([[13,2],[13,10]], "#76533e", 2);

  ctx.restore();
}

function drawLamp(x, y) {
  ctx.save();
  ctx.translate(x, y);

  ctx.fillStyle = "rgba(70,75,50,.15)";
  ctx.beginPath();
  ctx.ellipse(3, 3, 9, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  line([[0,0],[0,-32]], "#75634c", 3);

  ctx.fillStyle = "#6f6650";
  ctx.fillRect(-5, -36, 10, 7);

  ctx.fillStyle = "#f4d98b";
  ctx.beginPath();
  ctx.arc(0, -39, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#75634c";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.restore();
}

// =====================================
// ПОЧТОВЫЕ ЯЩИКИ
// =====================================

function drawMailbox(x, y, color) {
  ctx.save();
  ctx.translate(x, y);

  ctx.fillStyle = "#8b6849";
  ctx.fillRect(-2, 0, 4, 17);

  ctx.fillStyle = color;
  ctx.strokeStyle = "#6f634d";
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.roundRect(-9, -13, 18, 13, 3);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#f2e5c6";
  ctx.fillRect(-5, -9, 10, 2);

  ctx.restore();
}

// =====================================
// РЕКА И МОСТ
// =====================================

function drawRiver() {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.beginPath();
  ctx.moveTo(210, 505);
  ctx.quadraticCurveTo(450, 565, 690, 505);
  ctx.strokeStyle = "#a9ad79";
  ctx.lineWidth = 62;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(210, 505);
  ctx.quadraticCurveTo(450, 565, 690, 505);
  ctx.strokeStyle = "#82b9b5";
  ctx.lineWidth = 46;
  ctx.stroke();

  [[290,515],[365,535],[545,535],[620,515]].forEach(([x,y]) => {
    ctx.beginPath();
    ctx.ellipse(x, y, 10, 2.5, -.15, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(238,250,225,.65)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });

  ctx.restore();
}



// =====================================
// КОМПОЗИЦИЯ ГОРОДА
// =====================================

function drawScenery() {
  drawGarden(165, 205, 1);
  drawGarden(735, 205, -1);
  drawGarden(165, 385, 1);
  drawGarden(735, 385, -1);

  drawTree(190, 70, 0.85);
  drawTree(710, 70, 0.85);
  drawTree(25, 260, 0.8, true);
  drawTree(875, 260, 0.8);
  drawTree(280, 445, 0.7);
  drawTree(620, 445, 0.7, true);

  drawFlowers(230, 165, 0.8);
  drawFlowers(670, 165, 0.8);
  drawFlowers(225, 465, 0.8);
  drawFlowers(675, 465, 0.8);

  drawMailbox(112, 150, "#879f8b");
  drawMailbox(788, 150, "#d18a76");
  drawMailbox(112, 485, "#d6b66e");
  drawMailbox(788, 485, "#879f8b");

  drawBench(175, 285, -0.18);
  drawBench(725, 285, 0.18);

  // Фонари вынесены из зоны деревьев
  drawLamp(285, 115);
  drawLamp(545, 425);

  drawBush(125, 180, 0.6, true);
  drawBush(775, 180, 0.6, true);
  drawBush(125, 410, 0.6);
  drawBush(775, 410, 0.6, true);
}

// =====================================
// ТОЧКИ ДОСТАВКИ
// =====================================

function drawDestination(carConfig) {
  const p = POS(carConfig.goal);

  ctx.save();
  ctx.translate(p.x, p.y);

  ctx.fillStyle = "rgba(255,253,235,.9)";
  ctx.strokeStyle = carConfig.color;
  ctx.lineWidth = 3;

  ctx.beginPath();
  ctx.arc(0, 0, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = carConfig.color;
  ctx.beginPath();
  ctx.arc(0, 0, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// =====================================
// УКАЗАТЕЛИ
// =====================================

function getSwitchDirection(sw) {
  const config = levels[currentLevel];

  for (const car of config.cars) {
    for (const stage of car.stages) {
      if (stage.switch !== sw.id) continue;

      const path = stage.options[String(switches[sw.id])];
      const index = path.findIndex(node => sameNode(node, sw.pos));

      if (index !== -1 && path[index + 1]) {
        return directionAngle(path[index], path[index + 1]);
      }
    }
  }

  return 0;
}

function drawArrowSign(sw) {
  const p = POS(sw.pos);
  const angle = getSwitchDirection(sw);

  const offsetX = Math.cos(angle + Math.PI / 2) * 25;
  const offsetY = Math.sin(angle + Math.PI / 2) * 25;

  ctx.save();
  ctx.translate(p.x + offsetX, p.y + offsetY);

  ctx.fillStyle = "rgba(50,60,40,.18)";
  ctx.beginPath();
  ctx.ellipse(2, 17, 12, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#967452";
  ctx.fillRect(-2, 7, 4, 17);

  ctx.fillStyle = "#f8edcf";
  ctx.strokeStyle = "#927b5b";
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.roundRect(-15, -15, 30, 25, 6);
  ctx.fill();
  ctx.stroke();

  ctx.translate(0, -3);
  ctx.rotate(angle);

  ctx.strokeStyle = "#d98772";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.beginPath();
  ctx.moveTo(-7, 0);
  ctx.lineTo(7, 0);
  ctx.lineTo(2, -5);
  ctx.moveTo(7, 0);
  ctx.lineTo(2, 5);
  ctx.stroke();

  ctx.restore();
}

// =====================================
// ФУРГОНЧИКИ
// =====================================

function drawVan(x, y, color, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  ctx.fillStyle = "rgba(50,60,40,.2)";
  ctx.beginPath();
  ctx.ellipse(2, 5, 25, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#48483f";
  ctx.fillRect(-17, -13, 8, 5);
  ctx.fillRect(9, -13, 8, 5);
  ctx.fillRect(-17, 10, 8, 5);
  ctx.fillRect(9, 10, 8, 5);

  ctx.fillStyle = color;
  ctx.strokeStyle = "#786d58";
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.roundRect(-22, -12, 44, 24, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#f4e8d0";
  ctx.fillRect(8, -9, 11, 18);

  ctx.fillStyle = "#a8c9c8";
  ctx.fillRect(11, -7, 7, 8);

  ctx.fillStyle = "#bd9363";
  ctx.fillRect(-12, -5, 12, 11);

  ctx.restore();
}

// =====================================
// МАРШРУТЫ
// =====================================

function buildRoute(carConfig) {
  const route = [];

  for (const stage of carConfig.stages) {
    const part = stage.options[String(switches[stage.switch])];

    if (!part || part.length < 2) {
      throw new Error("Не найден участок маршрута");
    }

    if (route.length === 0) {
      if (!sameNode(part[0], carConfig.start)) {
        throw new Error("Маршрут не начинается в точке старта");
      }

      route.push(...part.map(n => [...n]));
      continue;
    }

    const last = route[route.length - 1];

    if (!sameNode(last, part[0])) {
      throw new Error("Участки маршрута не соединены");
    }

    route.push(...part.slice(1).map(n => [...n]));
  }

  return route.map(POS);
}

function createCars() {
  cars = levels[currentLevel].cars.map(config => ({
    id: config.id,
    color: config.color,
    goal: POS(config.goal),
    path: buildRoute(config),
    segment: 0,
    progress: 0,
    arrived: false
  }));
}

function carPosition(car) {
  const a = car.path[Math.min(car.segment, car.path.length - 1)];
  const b = car.path[Math.min(car.segment + 1, car.path.length - 1)];

  return {
    x: a.x + (b.x - a.x) * car.progress,
    y: a.y + (b.y - a.y) * car.progress
  };
}

function carAngle(car) {
  const a = car.path[Math.min(car.segment, car.path.length - 1)];
  const b = car.path[Math.min(car.segment + 1, car.path.length - 1)];

  return Math.atan2(b.y - a.y, b.x - a.x);
}

// =====================================
// ОТРИСОВКА ГОРОДА
// =====================================

function drawTown() {
  ctx.clearRect(0, 0, W, H);

  ctx.save();
  ctx.translate(CENTER_X, CENTER_Y);
  ctx.scale(SCALE, SCALE);
  ctx.translate(-CENTER_X, -CENTER_Y);

  drawGround();
  drawRiver();
  drawScenery();
  drawRoads();

  const config = levels[currentLevel];

  config.cars.forEach(drawDeliveryHouse);
  config.cars.forEach(drawDestination);
  config.switches.forEach(drawArrowSign);

  if (cars.length) {
    cars.forEach(car => {
      const p = carPosition(car);
      drawVan(p.x, p.y, car.color, carAngle(car));
    });
  } else {
    config.cars.forEach(car => {
      const p = POS(car.start);
      const firstPath = car.stages[0].options.false;

      const angle = firstPath && firstPath[1]
        ? directionAngle(firstPath[0], firstPath[1])
        : 0;

      drawVan(p.x, p.y, car.color, angle);
    });
  }

  ctx.restore();
}

// =====================================
// МОДАЛЬНОЕ ОКНО
// =====================================

function createModal() {
  overlay = document.createElement("div");

  overlay.style.cssText = `
    position:fixed;
    inset:0;
    z-index:1000;
    display:none;
    align-items:center;
    justify-content:center;
    background:rgba(48,57,42,.55);
    padding:20px;
    font-family:Nunito,sans-serif;
  `;

  overlay.innerHTML = `
    <div style="
      background:#fffdf5;
      border:3px solid #ded8c6;
      border-radius:24px;
      padding:32px 26px;
      width:100%;
      max-width:360px;
      text-align:center;
      box-shadow:0 8px 0 #d9d1bd;
    ">
      <div id="modal-emoji" style="font-size:48px">📦</div>
      <h2 id="modal-title" style="color:#4d5942;margin:12px 0"></h2>
      <p id="modal-text" style="color:#899078;line-height:1.5"></p>
      <button id="modal-button" style="
        margin-top:14px;
        border:0;
        border-radius:12px;
        padding:14px 22px;
        background:#d98772;
        color:white;
        font-family:inherit;
        font-weight:900;
        cursor:pointer;
        box-shadow:0 4px 0 #b76c5b;
      "></button>
    </div>
  `;

  document.body.appendChild(overlay);
}

function showModal(emoji, title, message, button, action) {
  overlay.style.display = "flex";

  overlay.querySelector("#modal-emoji").textContent = emoji;
  overlay.querySelector("#modal-title").textContent = title;
  overlay.querySelector("#modal-text").textContent = message;

  const btn = overlay.querySelector("#modal-button");
  btn.textContent = button;

  btn.onclick = () => {
    overlay.style.display = "none";
    action();
  };
}

// =====================================
// УРОВНИ
// =====================================

function loadLevel() {
  cancelAnimationFrame(animationId);

  running = false;
  finished = false;
  cars = [];

  const config = levels[currentLevel];

  switches = {};

  config.switches.forEach(sw => {
    switches[sw.id] = false;
  });

  levelLabel.textContent = `LEVEL 0${currentLevel + 1}`;
  hint.textContent = config.instruction;
  startButton.textContent = "НАЧАТЬ ДОСТАВКУ";

  drawTown();
}

function isRouteCorrect() {
  return cars.every(car => {
    const last = car.path[car.path.length - 1];
    return distance(last, car.goal) < 1;
  });
}

function finishGame(won) {
  running = false;
  finished = true;
  cancelAnimationFrame(animationId);

  AudioSystem.engineStop();

  if (!won) {
    AudioSystem.error();

    showModal(
      "🚧",
      "МАРШРУТ НЕ СРАБОТАЛ",
      "Один из курьеров приехал не по адресу. Попробуй другую комбинацию.",
      "ПОПРОБОВАТЬ СНОВА",
      loadLevel
    );

    return;
  }

  AudioSystem.success();

  if (currentLevel === levels.length - 1) {
    showModal(
      "🏆",
      "ГОРОД СПАСЁН!",
      "Все четыре курьера доставили посылки по адресам!",
      "ИГРАТЬ СНОВА",
      () => {
        currentLevel = 0;
        loadLevel();
      }
    );
  } else {
    showModal(
      "🎉",
      "ДОСТАВКА УДАЛАСЬ!",
      "Все курьеры на месте. Следующий район будет сложнее!",
      "СЛЕДУЮЩИЙ УРОВЕНЬ",
      () => {
        currentLevel++;
        loadLevel();
      }
    );
  }
}

// =====================================
// ДВИЖЕНИЕ
// =====================================

function updateCars(delta) {
  const speed = levels[currentLevel].speed;

  cars.forEach(car => {
    if (car.arrived) return;

    car.progress += delta * speed / 850;

    while (car.progress >= 1 && !car.arrived) {
      car.progress -= 1;
      car.segment++;

      if (car.segment >= car.path.length - 1) {
        car.segment = car.path.length - 1;
        car.progress = 0;
        car.arrived = true;
      }
    }
  });

  for (let i = 0; i < cars.length; i++) {
    for (let j = i + 1; j < cars.length; j++) {
      if (cars[i].arrived || cars[j].arrived) continue;

      const a = carPosition(cars[i]);
      const b = carPosition(cars[j]);

      if (distance(a, b) < 25) {
        finishGame(false);
        return;
      }
    }
  }

  if (cars.every(car => car.arrived)) {
    finishGame(isRouteCorrect());
  }
}

function gameLoop(timestamp) {
  if (!running) return;

  const delta = Math.min(timestamp - lastTime, 40);
  lastTime = timestamp;

  updateCars(delta);
  drawTown();

  if (running) {
    animationId = requestAnimationFrame(gameLoop);
  }
}

// =====================================
// КЛИКИ ПО УКАЗАТЕЛЯМ
// =====================================

canvas.addEventListener("click", event => {
  if (running || finished) return;

  const rect = canvas.getBoundingClientRect();

  const x = (event.clientX - rect.left) * W / rect.width;
  const y = (event.clientY - rect.top) * H / rect.height;

  const mapX = (x - CENTER_X) / SCALE + CENTER_X;
  const mapY = (y - CENTER_Y) / SCALE + CENTER_Y;

  levels[currentLevel].switches.forEach(sw => {
    const p = POS(sw.pos);
    const angle = getSwitchDirection(sw);

    const signX = p.x + Math.cos(angle + Math.PI / 2) * 25;
    const signY = p.y + Math.sin(angle + Math.PI / 2) * 25 - 27;

    if (distance(
      { x: mapX, y: mapY },
      { x: signX, y: signY }
    ) < 38) {
      switches[sw.id] = !switches[sw.id];
AudioSystem.init();
AudioSystem.click();
    }
  });

  drawTown();
});

// =====================================
// =====================================
// ЗВУК LITTLE DELIVERY
// =====================================

const AudioSystem = (() => {
  let audio = null;
  let master = null;
  let musicGain = null;
  let sfxGain = null;

  let musicTimer = null;
  let musicStep = 0;
  let musicEnabled = true;
  let soundEnabled = true;
  let engineOsc = null;
  let engineGain = null;

  const melody = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 783.99, 880.00, 783.99,
    523.25, 587.33, 659.25, 523.25,
    392.00, 523.25, 659.25, 587.33
  ];

  const bass = [
    130.81, 130.81, 164.81, 164.81,
    146.83, 146.83, 196.00, 196.00,
    110.00, 110.00, 146.83, 146.83,
    98.00, 98.00, 130.81, 130.81
  ];

  function createSoundControls() {
    if (document.getElementById("sound-controls")) return;

    const controls = document.createElement("div");
    controls.id = "sound-controls";

    controls.style.cssText = `
      display:flex;
      justify-content:center;
      gap:10px;
      margin:12px auto;
      font-family:inherit;
    `;

    const musicButton = document.createElement("button");
    musicButton.textContent = "♫ Музыка: ON";

    const soundButton = document.createElement("button");
    soundButton.textContent = "🔊 Звуки: ON";

    [musicButton, soundButton].forEach(button => {
      button.style.cssText = `
        border:2px solid #d8d0bc;
        background:#fffdf5;
        color:#59634b;
        border-radius:12px;
        padding:9px 14px;
        cursor:pointer;
        font-family:inherit;
        font-weight:bold;
      `;
    });

    musicButton.onclick = () => {
      const enabled = toggleMusic();
      musicButton.textContent = enabled
        ? "♫ Музыка: ON"
        : "♫ Музыка: OFF";
    };

    soundButton.onclick = () => {
      const enabled = toggleSound();
      soundButton.textContent = enabled
        ? "🔊 Звуки: ON"
        : "🔇 Звуки: OFF";

      if (!enabled) engineStop();
    };

    controls.appendChild(musicButton);
    controls.appendChild(soundButton);

    canvas.parentElement.appendChild(controls);
  }

  function init() {
    if (audio) {
      if (audio.state === "suspended") audio.resume();
      return;
    }

    audio = new (window.AudioContext || window.webkitAudioContext)();

    master = audio.createGain();
    musicGain = audio.createGain();
    sfxGain = audio.createGain();

    master.gain.value = 0.7;
    musicGain.gain.value = 0.45;
    sfxGain.gain.value = 0.8;

    musicGain.connect(master);
    sfxGain.connect(master);
    master.connect(audio.destination);
    createSoundControls();
    

    if (musicEnabled) startMusic();
  }

  function tone(freq, duration, type = "sine", volume = 0.15, destination = sfxGain) {
    if (!audio || !soundEnabled) return;

    const osc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = type;
    osc.frequency.value = freq;

    gain.gain.setValueAtTime(0.0001, audio.currentTime);
    gain.gain.linearRampToValueAtTime(volume, audio.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      audio.currentTime + duration
    );

    osc.connect(gain);
    gain.connect(destination);

    osc.start();
    osc.stop(audio.currentTime + duration + 0.03);
  }

  function musicNote(freq, duration = 0.35, volume = 0.08) {
    if (!audio || !musicEnabled) return;

    const osc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = "triangle";
    osc.frequency.value = freq;

    gain.gain.setValueAtTime(0.0001, audio.currentTime);
    gain.gain.linearRampToValueAtTime(volume, audio.currentTime + 0.04);
    gain.gain.setValueAtTime(volume, audio.currentTime + duration * 0.5);
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      audio.currentTime + duration
    );

    osc.connect(gain);
    gain.connect(musicGain);

    osc.start();
    osc.stop(audio.currentTime + duration + 0.02);
  }

  function playMusicStep() {
    if (!audio || !musicEnabled) return;

    const step = musicStep % melody.length;

    musicNote(melody[step], 0.38, 0.065);

    // Бас через шаг, чтобы музыка не перегружалась
    if (step % 2 === 0) {
      musicNote(bass[step], 0.55, 0.035);
    }

    // Иногда тихий колокольчик
    if (step === 3 || step === 11) {
      musicNote(melody[step] * 2, 0.22, 0.025);
    }

    musicStep++;
  }

  function startMusic() {
    if (!audio || !musicEnabled || musicTimer) return;

    musicStep = 0;
    playMusicStep();

    musicTimer = setInterval(playMusicStep, 420);
  }

  function stopMusic() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  function click() {
    if (!audio) return;

    tone(750, 0.045, "square", 0.045);
    tone(480, 0.07, "triangle", 0.035);
  }

  function startSound() {
    if (!audio) return;

    tone(330, 0.12, "triangle", 0.09);
    setTimeout(() => tone(440, 0.18, "triangle", 0.07), 100);
  }

  function success() {
    if (!audio) return;

    tone(523.25, 0.18, "triangle", 0.12);
    setTimeout(() => tone(659.25, 0.18, "triangle", 0.12), 130);
    setTimeout(() => tone(783.99, 0.3, "triangle", 0.14), 260);
  }

  function error() {
    if (!audio) return;

    tone(220, 0.18, "sawtooth", 0.07);
    setTimeout(() => tone(180, 0.22, "triangle", 0.06), 150);
  }

  function toggleMusic() {
    musicEnabled = !musicEnabled;

    if (musicEnabled) {
      if (!audio) init();
      startMusic();
    } else {
      stopMusic();
    }

    return musicEnabled;
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    return soundEnabled;
  }

  function engineStart() {
    if (!audio || !soundEnabled || engineOsc) return;

    engineOsc = audio.createOscillator();
    engineGain = audio.createGain();

    engineOsc.type = "sawtooth";
    engineOsc.frequency.value = 65;

    engineGain.gain.value = 0.0001;

    engineOsc.connect(engineGain);
    engineGain.connect(sfxGain);

    engineGain.gain.linearRampToValueAtTime(
      0.035,
      audio.currentTime + 0.4
    );

    engineOsc.start();
  }

  function engineStop() {
    if (!engineOsc) return;

    engineGain.gain.cancelScheduledValues(audio.currentTime);
    engineGain.gain.setValueAtTime(engineGain.gain.value, audio.currentTime);
    engineGain.gain.linearRampToValueAtTime(
      0.0001,
      audio.currentTime + 0.25
    );

    const oldOsc = engineOsc;

    setTimeout(() => {
      try {
        oldOsc.stop();
      } catch (e) {}
    }, 300);

    engineOsc = null;
    engineGain = null;
  }

  return {
    init,
    click,
    startSound,
    success,
    error,
    toggleMusic,
    toggleSound,
    engineStart,
    engineStop
  };
})();

// СТАРТ
// =====================================

startButton.addEventListener("click", () => {
  if (running) return;

  AudioSystem.init();

  if (finished) {
    loadLevel();
    return;
  }

  try {
    createCars();
  } catch (error) {
    console.error(error);
    hint.textContent = "Ошибка соединения дорожек. Проверь консоль.";
    AudioSystem.error();
    return;
  }

  AudioSystem.startSound();
  AudioSystem.engineStart();

  running = true;
  lastTime = 0;

  hint.textContent = "Курьеры уже в пути! 🚚";
  startButton.textContent = "ДОСТАВКА ИДЁТ...";

  animationId = requestAnimationFrame(gameLoop);
});

// =====================================
// ИНИЦИАЛИЗАЦИЯ
// =====================================

createModal();
loadLevel();
