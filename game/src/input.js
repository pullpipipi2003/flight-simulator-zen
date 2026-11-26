// Keyboard and mouse flight simulator input
export function createInput() {
  const keys = {
    pitchUp: false,
    pitchDown: false,
    rollLeft: false,
    rollRight: false,
    yawLeft: false,
    yawRight: false,
    throttleUp: false,
    throttleDown: false,
  };

  let toggleCamera = false;
  let reset = false;

  window.addEventListener('keydown', (e) => {
    switch (e.code) {
      case 'ArrowUp':
      case 'KeyW':
        keys.pitchDown = true;
        break;
      case 'ArrowDown':
      case 'KeyS':
        keys.pitchUp = true;
        break;
      case 'ArrowLeft':
      case 'KeyA':
        keys.rollLeft = true;
        break;
      case 'ArrowRight':
      case 'KeyD':
        keys.rollRight = true;
        break;
      case 'KeyQ':
        keys.yawLeft = true;
        break;
      case 'KeyE':
        keys.yawRight = true;
        break;
      case 'ShiftLeft':
      case 'ShiftRight':
        keys.throttleUp = true;
        break;
      case 'ControlLeft':
      case 'ControlRight':
        keys.throttleDown = true;
        break;
      case 'KeyC':
        toggleCamera = true;
        break;
      case 'KeyR':
        reset = true;
        break;
    }
  });

  window.addEventListener('keyup', (e) => {
    switch (e.code) {
      case 'ArrowUp':
      case 'KeyW':
        keys.pitchDown = false;
        break;
      case 'ArrowDown':
      case 'KeyS':
        keys.pitchUp = false;
        break;
      case 'ArrowLeft':
      case 'KeyA':
        keys.rollLeft = false;
        break;
      case 'ArrowRight':
      case 'KeyD':
        keys.rollRight = false;
        break;
      case 'KeyQ':
        keys.yawLeft = false;
        break;
      case 'KeyE':
        keys.yawRight = false;
        break;
      case 'ShiftLeft':
      case 'ShiftRight':
        keys.throttleUp = false;
        break;
      case 'ControlLeft':
      case 'ControlRight':
        keys.throttleDown = false;
        break;
    }
  });

  return {
    keys,
    takeToggleCamera() {
      const val = toggleCamera;
      toggleCamera = false;
      return val;
    },
    takeReset() {
      const val = reset;
      reset = false;
      return val;
    },
  };
}
