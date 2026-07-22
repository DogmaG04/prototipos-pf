const COMBUSTIBLES = [
  { id: 1, nombre: "Magna", color: "#00d4ff", precioLitro: 24.49 },
  { id: 2, nombre: "Premium", color: "#a6e3a1", precioLitro: 28.19 },
  { id: 3, nombre: "Diésel", color: "#fab387", precioLitro: 26.89 },
];

const SURTIMIENTOS = [
  { id: 1, nombre: "Magna", color: "#00d4ff", precio: 24.49 },
  { id: 2, nombre: "Premium", color: "#a6e3a1", precio: 28.19 },
  { id: 3, nombre: "Diésel", color: "#fab387", precio: 26.89 },
];

const SURTIDORES = [
  {
    id: 1,
    codigo: "S-001",
    ubicacion: "Isla 1",
    estado: "activo",
    surtidos: [
      { combustibleId: 1, nivel: 72, capacidad: 10000 },
      { combustibleId: 2, nivel: 45, capacidad: 8000 },
      { combustibleId: 3, nivel: 88, capacidad: 10000 },
    ],
  },
  {
    id: 2,
    codigo: "S-002",
    ubicacion: "Isla 1",
    estado: "activo",
    surtidos: [
      { combustibleId: 1, nivel: 55, capacidad: 10000 },
      { combustibleId: 2, nivel: 30, capacidad: 8000 },
      { combustibleId: 3, nivel: 12, capacidad: 10000 },
    ],
  },
  {
    id: 3,
    codigo: "S-003",
    ubicacion: "Isla 2",
    estado: "activo",
    surtidos: [
      { combustibleId: 1, nivel: 90, capacidad: 10000 },
      { combustibleId: 2, nivel: 67, capacidad: 8000 },
      { combustibleId: 3, nivel: 41, capacidad: 10000 },
    ],
  },
  {
    id: 4,
    codigo: "S-004",
    ubicacion: "Isla 2",
    estado: "mantenimiento",
    surtidos: [
      { combustibleId: 1, nivel: 15, capacidad: 10000 },
      { combustibleId: 2, nivel: 8, capacidad: 8000 },
      { combustibleId: 3, nivel: 52, capacidad: 10000 },
    ],
  },
  {
    id: 5,
    codigo: "S-005",
    ubicacion: "Isla 3",
    estado: "activo",
    surtidos: [
      { combustibleId: 1, nivel: 38, capacidad: 10000 },
      { combustibleId: 2, nivel: 60, capacidad: 8000 },
      { combustibleId: 3, nivel: 95, capacidad: 10000 },
    ],
  },
  {
    id: 6,
    codigo: "S-006",
    ubicacion: "Isla 3",
    estado: "fuera de servicio",
    surtidos: [
      { combustibleId: 1, nivel: 0, capacidad: 10000 },
      { combustibleId: 2, nivel: 0, capacidad: 8000 },
      { combustibleId: 3, nivel: 0, capacidad: 10000 },
    ],
  },
];

const VENTAS = [
  { id: 1, fecha: "2026-07-22 08:15:00", surtidor: "S-001", combustible: "Magna", litros: 42.5, total: 1040.83, surtidorId: 1, combustibleId: 1 },
  { id: 2, fecha: "2026-07-22 08:32:00", surtidor: "S-001", combustible: "Premium", litros: 30.0, total: 845.70, surtidorId: 1, combustibleId: 2 },
  { id: 3, fecha: "2026-07-22 09:05:00", surtidor: "S-002", combustible: "Magna", litros: 55.2, total: 1352.35, surtidorId: 2, combustibleId: 1 },
  { id: 4, fecha: "2026-07-22 09:20:00", surtidor: "S-003", combustible: "Diésel", litros: 80.0, total: 2151.20, surtidorId: 3, combustibleId: 3 },
  { id: 5, fecha: "2026-07-22 09:45:00", surtidor: "S-003", combustible: "Magna", litros: 38.7, total: 948.16, surtidorId: 3, combustibleId: 1 },
  { id: 6, fecha: "2026-07-22 10:10:00", surtidor: "S-001", combustible: "Diésel", litros: 62.3, total: 1675.25, surtidorId: 1, combustibleId: 3 },
  { id: 7, fecha: "2026-07-22 10:30:00", surtidor: "S-005", combustible: "Premium", litros: 25.0, total: 704.75, surtidorId: 5, combustibleId: 2 },
  { id: 8, fecha: "2026-07-22 10:55:00", surtidor: "S-002", combustible: "Diésel", litros: 47.8, total: 1285.34, surtidorId: 2, combustibleId: 3 },
  { id: 9, fecha: "2026-07-22 11:15:00", surtidor: "S-005", combustible: "Magna", litros: 60.1, total: 1472.45, surtidorId: 5, combustibleId: 1 },
  { id: 10, fecha: "2026-07-22 11:40:00", surtidor: "S-003", combustible: "Premium", litros: 35.4, total: 997.93, surtidorId: 3, combustibleId: 2 },
  { id: 11, fecha: "2026-07-22 12:00:00", surtidor: "S-001", combustible: "Magna", litros: 28.9, total: 707.76, surtidorId: 1, combustibleId: 1 },
  { id: 12, fecha: "2026-07-22 12:25:00", surtidor: "S-002", combustible: "Premium", litros: 19.6, total: 552.52, surtidorId: 2, combustibleId: 2 },
  { id: 13, fecha: "2026-07-22 12:50:00", surtidor: "S-005", combustible: "Diésel", litros: 71.2, total: 1914.57, surtidorId: 5, combustibleId: 3 },
  { id: 14, fecha: "2026-07-22 13:10:00", surtidor: "S-003", combustible: "Magna", litros: 44.0, total: 1077.56, surtidorId: 3, combustibleId: 1 },
  { id: 15, fecha: "2026-07-22 13:35:00", surtidor: "S-001", combustible: "Premium", litros: 50.2, total: 1415.14, surtidorId: 1, combustibleId: 2 },
];

const ALERTAS = [
  { id: 1, tipo: "critica", surtidor: "S-004", mensaje: "Surtidor fuera de servicio — mantenimiento programado", timestamp: "2026-07-22 07:00:00" },
  { id: 2, tipo: "critica", surtidor: "S-006", mensaje: "Surtidor fuera de servicio — fallo mecánico", timestamp: "2026-07-22 06:30:00" },
  { id: 3, tipo: "advertencia", surtidor: "S-002", mensaje: "Nivel bajo de Diésel — 12% restante", timestamp: "2026-07-22 09:15:00" },
  { id: 4, tipo: "advertencia", surtidor: "S-002", mensaje: "Nivel bajo de Premium — 30% restante", timestamp: "2026-07-22 10:00:00" },
  { id: 5, tipo: "advertencia", surtidor: "S-004", mensaje: "Nivel crítico de Premium — 8% restante", timestamp: "2026-07-22 10:30:00" },
  { id: 6, tipo: "info", surtidor: "S-001", mensaje: "Mantenimiento preventivo completado", timestamp: "2026-07-22 07:45:00" },
  { id: 7, tipo: "advertencia", surtidor: "S-004", mensaje: "Nivel bajo de Magna — 15% restante", timestamp: "2026-07-22 11:00:00" },
  { id: 8, tipo: "info", surtidor: "S-003", mensaje: "Reabastecimiento de Magna registrado", timestamp: "2026-07-22 11:30:00" },
  { id: 9, tipo: "critica", surtidor: "S-002", mensaje: "Nivel crítico de Diésel — requiere reabastecimiento urgente", timestamp: "2026-07-22 12:45:00" },
  { id: 10, tipo: "info", surtidor: "S-005", mensaje: "Cierre de turno registrado correctamente", timestamp: "2026-07-22 13:00:00" },
];
