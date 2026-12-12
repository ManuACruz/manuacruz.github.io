// Estilos de las cuentas del rosario. Se desbloquean al rezar más Rosarios (campo `desde`).
// colores: [brillo, cuerpo, sombra, resplandor] de una cuenta completada.
export const ESTILOS = [
  { id: 'oro', nombre: 'Oro', desde: 0, colores: ['#fff6c8', '#f4bd3a', '#a8690c', 'rgba(255,196,70,0.85)'] },
  { id: 'nacar', nombre: 'Nácar', desde: 3, colores: ['#ffffff', '#e9e4f2', '#a79fc4', 'rgba(235,228,255,0.85)'] },
  { id: 'olivo', nombre: 'Madera de olivo', desde: 7, colores: ['#f3d9a8', '#b9824a', '#6a4220', 'rgba(230,180,110,0.7)'] },
  { id: 'cristal', nombre: 'Cristal azul', desde: 15, colores: ['#e8f7ff', '#5fb4f0', '#1f5fae', 'rgba(120,200,255,0.9)'] },
  { id: 'rosa', nombre: 'Rosa', desde: 30, colores: ['#fff0f4', '#f48fb1', '#b0446c', 'rgba(255,150,190,0.85)'] },
];

export const estilo = (id) => ESTILOS.find((e) => e.id === id) || ESTILOS[0];
export const disponible = (e, rosarios, todos = false) => todos || rosarios >= e.desde;
