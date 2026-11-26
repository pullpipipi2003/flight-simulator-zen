# ZenithFlight - 3D Canyon Flight Simulator

An original, high-performance 3D flight simulator built from scratch for the [make.fun](https://make.fun) bounty `best-flight-game-20261126-0057`.

[![make.fun · best-flight-game-20261126-0057](https://make.fun/badge/best-flight-game-20261126-0057.svg)](https://make.fun/bounty/best-flight-game-20261126-0057?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261126-0057)
[![rank](https://make.fun/badge/best-flight-game-20261126-0057/pullpipipi2003/flight-simulator-zen/rank.svg)](https://make.fun/bounty/best-flight-game-20261126-0057/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261126-0057)
[![reward](https://make.fun/badge/best-flight-game-20261126-0057/pullpipipi2003/flight-simulator-zen/reward.svg)](https://make.fun/bounty/best-flight-game-20261126-0057?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261126-0057)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Features
- **Pure WebGL 3D Engine**: No external dependencies or online CDN calls; operates 100% offline with zero network requests.
- **Flight Physics**: Realistic aerodynamic lift, drag, throttle control, stall physics, bank angles, and turn rates.
- **Terrain & Environment**: Procedural canyon river valley, illuminated runway with approach landing lights, and navigational waypoint rings.
- **Full Avionics HUD**: Pitch ladder, artificial horizon line, calibrated airspeed indicator (KTS), altimeter (ALT FT), compass heading tape (HDG DEG), and throttle percentage.
- **Dual Camera Modes**: Cockpit pilot view with interior frame and Chase third-person exterior perspective.
- **Mission Objectives**: Ring navigation time-trials, canyon low-altitude patrol, and runway landing challenges.

## Controls
- `W` / `S` or `ArrowUp` / `ArrowDown`: Pitch down / up (flight stick elevator)
- `A` / `D` or `ArrowLeft` / `ArrowRight`: Roll left / right (ailerons)
- `Q` / `E`: Rudder yaw left / right
- `Shift` / `Ctrl`: Throttle up / down (0% - 100%)
- `C`: Toggle camera view (Cockpit / Chase)
- `P` / `Esc`: Pause simulator
- `R`: Reset / restart flight sortie

## Architecture
- `game/index.html`: Entrypoint with full-screen canvas and accessibility labels.
- `game/src/config.js`: Flight envelope constants, aerodynamics tuning, mission parameters, and color palettes.
- `game/src/math3d.js`: Vector3, Matrix4, and Quaternion transforms for 3D graphics and camera projections.
- `game/src/gl.js`: WebGL shader program compiler, buffer bindings, and lighting utilities.
- `game/src/aircraft.js`: Aircraft 3D geometry, control surfaces, collision meshes, and cockpit canopy rendering.
- `game/src/terrain.js`: Procedural heightfield canyon terrain, canyon walls, riverbed, and asphalt runway strip.
- `game/src/world.js`: Simulation state, flight dynamics integration, target rings, collision detection, and score.
- `game/src/hud.js`: Avionics heads-up display, pitch ladder, compass tape, altimeter, and flight telemetry.
- `game/src/input.js`: Responsive keyboard and mouse flight controls.
- `game/src/shots.js`: Automated screenshot staging for headless quality assurance.
- `game/src/main.js`: Main requestAnimationFrame game loop and state coordinator.
