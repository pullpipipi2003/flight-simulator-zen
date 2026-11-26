// ZenithFlight configuration and flight parameters
export const STEP = 1 / 60;

export const FLIGHT = {
  minSpeed: 40,
  maxSpeed: 240,
  cruiseSpeed: 120,
  stallSpeed: 45,
  acceleration: 35,
  pitchRate: 1.2,
  rollRate: 2.2,
  yawRate: 0.8,
  dragFactor: 0.0008,
  liftSlope: 0.05,
  gravity: 9.81,
};

export const RUNWAY = {
  startX: 0,
  startY: 2,
  startZ: -1200,
  length: 1000,
  width: 60,
};

export const RINGS = [
  { x: 0, y: 150, z: -500, radius: 35, hit: false },
  { x: 120, y: 220, z: 200, radius: 35, hit: false },
  { x: -180, y: 180, z: 900, radius: 35, hit: false },
  { x: -80, y: 280, z: 1700, radius: 35, hit: false },
  { x: 150, y: 350, z: 2500, radius: 35, hit: false },
  { x: 300, y: 260, z: 3400, radius: 35, hit: false },
  { x: 100, y: 180, z: 4200, radius: 35, hit: false },
  { x: -120, y: 120, z: 5000, radius: 35, hit: false },
];

export const PALETTE = {
  skyZenith: '#0c1a30',
  skyHorizon: '#2b4c7e',
  fogColor: [0.18, 0.30, 0.48],
  sunDir: [0.6, 0.7, 0.4],
  terrainLow: [0.22, 0.28, 0.20],
  terrainHigh: [0.55, 0.45, 0.38],
  terrainPeak: [0.75, 0.75, 0.78],
  hudGreen: '#39ff14',
  hudAmber: '#ffaa00',
  hudRed: '#ff3333',
};
