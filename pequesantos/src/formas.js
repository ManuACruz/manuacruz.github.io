// Las formas de oración. Cada una existe dos veces y deben parecerse:
// aquí como trazado de canvas (unidad: radio 1, y hacia abajo) y en liquido.js como SDF (y hacia arriba).
export const FORMA_ID = { circulo: 0, cruz: 1, rombo: 2, corazon: 3, senal: 4, triangulo: 5, llama: 6, estrella: 7 };

// Tamaño relativo de cada forma en el camino (1 = separación entre cuentas).
export const TAM = { circulo: 0.42, cruz: 0.56, rombo: 0.55, corazon: 0.58, senal: 0.5, triangulo: 0.54, llama: 0.52, estrella: 0.58 };

export function trazar(ctx, forma, r) {
  ctx.beginPath();
  switch (forma) {
    case 'circulo':
      ctx.arc(0, 0, r * 0.8, 0, Math.PI * 2);
      break;
    case 'cruz': {
      const a = 0.17 * r, b = 0.85 * r, c = 0.6 * r, y0 = -0.49 * r, y1 = -0.15 * r;
      ctx.moveTo(-a, -b); ctx.lineTo(a, -b); ctx.lineTo(a, y0); ctx.lineTo(c, y0); ctx.lineTo(c, y1);
      ctx.lineTo(a, y1); ctx.lineTo(a, b); ctx.lineTo(-a, b); ctx.lineTo(-a, y1); ctx.lineTo(-c, y1);
      ctx.lineTo(-c, y0); ctx.lineTo(-a, y0);
      ctx.closePath();
      break;
    }
    case 'rombo':
      ctx.moveTo(0, -0.9 * r); ctx.lineTo(0.64 * r, 0); ctx.lineTo(0, 0.9 * r); ctx.lineTo(-0.64 * r, 0);
      ctx.closePath();
      break;
    case 'corazon':
      ctx.moveTo(0, 0.85 * r);
      ctx.bezierCurveTo(-0.2 * r, 0.62 * r, -0.98 * r, 0.12 * r, -0.86 * r, -0.36 * r);
      ctx.bezierCurveTo(-0.74 * r, -0.88 * r, -0.12 * r, -0.92 * r, 0, -0.42 * r);
      ctx.bezierCurveTo(0.12 * r, -0.92 * r, 0.74 * r, -0.88 * r, 0.86 * r, -0.36 * r);
      ctx.bezierCurveTo(0.98 * r, 0.12 * r, 0.2 * r, 0.62 * r, 0, 0.85 * r);
      ctx.closePath();
      break;
    case 'senal': {
      // cruz griega (brazos iguales): la señal de la cruz
      const a = 0.27 * r, b = 0.76 * r;
      ctx.moveTo(-a, -b); ctx.lineTo(a, -b); ctx.lineTo(a, -a); ctx.lineTo(b, -a); ctx.lineTo(b, a);
      ctx.lineTo(a, a); ctx.lineTo(a, b); ctx.lineTo(-a, b); ctx.lineTo(-a, a); ctx.lineTo(-b, a);
      ctx.lineTo(-b, -a); ctx.lineTo(-a, -a);
      ctx.closePath();
      break;
    }
    case 'triangulo': // el Credo: la Trinidad
      ctx.moveTo(0, -0.75 * r); ctx.lineTo(0.86 * r, 0.75 * r); ctx.lineTo(-0.86 * r, 0.75 * r);
      ctx.closePath();
      break;
    case 'llama': // la jaculatoria
      ctx.moveTo(0, -0.71 * r);
      ctx.lineTo(0.471 * r, 0.016 * r);
      ctx.arc(0, 0.3 * r, 0.55 * r, -0.543, Math.PI + 0.543);
      ctx.closePath();
      break;
    case 'estrella': // las Letanías: «Estrella de la mañana»
      for (let k = 0; k < 10; k++) {
        const a = -Math.PI / 2 + (k * Math.PI) / 5, q = (k % 2 ? 0.43 : 0.91) * r;
        ctx.lineTo(Math.cos(a) * q, 0.08 * r + Math.sin(a) * q);
      }
      ctx.closePath();
      break;
  }
}
