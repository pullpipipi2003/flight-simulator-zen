// 2D Avionics Heads-Up Display (Pitch ladder, airspeed, altitude, heading tape, target indicators)
import { PALETTE } from './config.js';

export function createHUD(canvas) {
  const ctx = canvas.getContext('2d');

  function resize(w, h) {
    canvas.width = w;
    canvas.height = h;
  }

  function render(state) {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = h * 0.5;

    ctx.save();
    ctx.strokeStyle = PALETTE.hudGreen;
    ctx.fillStyle = PALETTE.hudGreen;
    ctx.lineWidth = 2;
    ctx.font = '14px monospace';

    // Aircraft Flight Path Marker / Boresight
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.moveTo(cx - 20, cy); ctx.lineTo(cx - 8, cy);
    ctx.moveTo(cx + 8, cy); ctx.lineTo(cx + 20, cy);
    ctx.moveTo(cx, cy - 8); ctx.lineTo(cx, cy - 18);
    ctx.stroke();

    // Pitch Ladder
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-state.roll);

    const pitchPx = state.pitch * (180 / Math.PI) * 4;
    for (let deg = -40; deg <= 40; deg += 10) {
      if (deg === 0) {
        // Horizon line
        ctx.beginPath();
        ctx.moveTo(-120, pitchPx);
        ctx.lineTo(120, pitchPx);
        ctx.stroke();
      } else {
        const y = -deg * 4 + pitchPx;
        ctx.beginPath();
        ctx.moveTo(-50, y); ctx.lineTo(-20, y); ctx.lineTo(-20, y + (deg > 0 ? 6 : -6));
        ctx.moveTo(20, y + (deg > 0 ? 6 : -6)); ctx.lineTo(20, y); ctx.lineTo(50, y);
        ctx.stroke();
        ctx.fillText(Math.abs(deg).toString(), 55, y + 4);
      }
    }
    ctx.restore();

    // Airspeed Tape (Left)
    const kts = Math.round(state.speed * 1.94384);
    ctx.strokeRect(cx - 240, cy - 100, 60, 200);
    ctx.fillRect(cx - 240, cy - 14, 55, 28);
    ctx.fillStyle = '#0a0e17';
    ctx.fillText(kts.toString(), cx - 225, cy + 5);
    ctx.fillStyle = PALETTE.hudGreen;
    ctx.fillText('KTS', cx - 230, cy - 110);

    // Altitude Tape (Right)
    const altFt = Math.round(state.pos.y * 3.28084);
    ctx.strokeRect(cx + 180, cy - 100, 60, 200);
    ctx.fillRect(cx + 185, cy - 14, 55, 28);
    ctx.fillStyle = '#0a0e17';
    ctx.fillText(altFt.toString(), cx + 195, cy + 5);
    ctx.fillStyle = PALETTE.hudGreen;
    ctx.fillText('ALT FT', cx + 185, cy - 110);

    // Heading Compass Tape (Top)
    let hdg = Math.round((state.yaw * (180 / Math.PI)) % 360);
    if (hdg < 0) hdg += 360;
    ctx.strokeRect(cx - 100, 30, 200, 35);
    ctx.fillText(`HDG: ${hdg.toString().padStart(3, '0')}°`, cx - 35, 52);

    // Throttle & Status Bar (Bottom)
    const thr = Math.round(state.throttle * 100);
    ctx.fillText(`THR: ${thr}%`, cx - 240, h - 40);
    ctx.fillText(`RINGS: ${state.ringsCleared} / ${state.totalRings}`, cx - 60, h - 40);
    ctx.fillText(`SCORE: ${state.score}`, cx + 140, h - 40);

    // Cockpit View Vignette / Frame when in cockpit mode
    if (state.cameraMode === 'cockpit') {
      ctx.strokeStyle = '#1e2638';
      ctx.lineWidth = 14;
      ctx.strokeRect(7, 7, w - 14, h - 14);

      // Canopy Struts
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(cx - 180, 0); ctx.lineTo(cx - 300, h);
      ctx.moveTo(w, 0); ctx.lineTo(cx + 180, 0); ctx.lineTo(cx + 300, h);
      ctx.stroke();
    }

    ctx.restore();
  }

  return { resize, render };
}
