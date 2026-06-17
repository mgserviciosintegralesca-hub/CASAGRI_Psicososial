export interface Familiar {
  id: string;
  nombre: string;
  parentesco: string; // Hijo, Esposo/a, Padre, Madre, etc.
  edad: number;
  nivelAcademico: string; // Sin escolaridad, Primaria, Secundaria, Bachillerato, Técnico, Universitario, Posgrado
  padecimientos: string; // Enfermedades, tratamientos médicos, etc.
  tieneTratamiento: boolean;
  trabaja?: boolean;
  ingresoMensual?: number;
  tipoTrabajo?: string; // Fijo, Temporal, Informal, No aplica, etc. (condiciones)
  tratamientoIndeterminado?: boolean;
  cursaEstudios?: boolean;
  tipoEstudios?: string;
}

export interface Intervencion {
  id: string;
  fecha: string;
  tipo: string; // Visita Domiciliaria, Apoyo Económico, Sesión Psicológica, Orientación Legal, Seguimiento
  descripcion: string;
  profesional: string; // Trabajador Social responsable
  compromisos: string;
  proximaAccion?: string;
}

export interface CitaAlerta {
  id: string;
  trabajadorId: string;
  trabajadorNombre: string;
  fecha: string;
  hora: string;
  motivo: string;
  prioridad: 'Baja' | 'Media' | 'Alta';
  completada: boolean;
  notificado: boolean;
}

export interface Trabajador {
  id: string; // identificador único (cédula o código de empleado)
  nombre: string;
  cargo: string;
  departamento: string;
  edad: number;
  telefono: string;
  correo: string;
  createdAt: string;
  lugarNacimiento?: string;
  fechaNacimiento?: string;
  fechaIngreso?: string;
  escolaridad?: string;
  titularidad?: string;

  // 1. Vivienda y Entorno (Socioambiental)
  vivienda: {
    tipo: string; // Propia, Alquilada, Hipotecada, Cedida, Zona de riesgo
    tipoInmueble: string; // Casa, Apartamento, Residencia, Anexo, Rancho
    materiales: string; // Concreto/Ladrillo, Madera, Lámina/Precaria, Mixto
    materialTecho: string; // Tejas, Concreto/Placa, Lámina de Zinc/Zinc, Eternit, Paja/Palma, Desecho/Precaris, Otro
    materialParedes: string; // Ladrillo/Bloque, Madera/Tabla, Adobe, Lámina de Zinc/Metal, Bahareque, Desecho, Otro
    materialPiso: string; // Cerámica/Baldosa, Cemento, Tierra, Madera, Ladrillo, Otro
    ubicacionGeografica: string; // Barrio, Ciudad, Sector, Coordenadas descriptivas
    parroquia?: string;
    municipio?: string;
    ciudad?: string;
    estado?: string;
    serviciosBasicos: string[]; // ['Servicio de Agua', 'Luz Eléctrica', 'Alcantarillado', 'Recolección de Basura']
    aguasServidas: string; // Red de alcantarillado, Pozo séptico, Pozo ciego, Letrina, Descarga directa / Sin alcantarillado
    condicionesPatioJardin: string; // Excelente, Bueno, Regular, Mal estado, No posee patio/jardín
    numeroHabitaciones: number;
    numeroBanos: number;
    personasHabitan: number;
    poseeMascotas: string; // No posee / Sí (especificar)
    frecuenciaAgua: string; // Diario permanente, Diario por horas, Interdiario, Semanal, Ocasional, Sin agua directa
    requiereCisterna: boolean; // Requiere abastecimiento por camión cisterna
    poseeLetrina: boolean; // Posee letrina
    conectividadRed: string; // Sin conectividad, Limitada (móvil), Buena (fibra/cable)
    mediosTransporte: string[]; // ['Transporte Público', 'Vehículo Propio', 'A Pie', 'Bicicleta', 'Moto Propia', 'Mototaxi', 'Taxi', 'Transporte de la Empresa']
    observacionesVivienda: string; // Notas o comentarios finales sobre la situación socioambiental/habitacional
  };

  // 2. Ingresos y Socioeconomía
  socioeconomia: {
    nivelIngresos: string; // Menos del Mínimo, 1 Salario Mínimo, 1-2 Salarios, 2-3 Salarios, Más de 4 Salarios
    otrosIngresos: string; // Sí, No, Especificar
    montoOtrosIngresos?: string; // En caso de tener otros ingresos, especificar monto aproximado
    egresosAproximados: string; // Estimación mensual de gastos principales
    aportantesGastos: string; // ¿Quiénes hacen los aportes en los gastos estimados de la vivienda?
    situacionDeuda: string; // Ninguna, Manejable, Alta/Preocupante, Crítica (sobreendeudado)
    personasDependientes: number;
    observacionesSocioeconomia: string; // Nota o comentarios finales sobre la situación socioeconómica
  };

  // 3. Cuadro Familiar
  familia: {
    miembrosConQuienesVive: number;
    parentescosConQuienesVive: string[]; // ¿Con quién vive? (Ej: Solo, Con hijos, Con padres, etc.)
    integrantes: Familiar[];
  };

  // 4. Salud Mental y General
  saludMental: {
    antecedentesPersonales: string[]; // ['Ansiedad', 'Depresión', 'Estrés laboral', 'Ninguno', 'Otro']
    antecedentesDetalle: string;
    recibeTratamiento: boolean;
    tratamientoDetalle: string;
    tratamientoIndeterminado?: boolean;
    historialFamiliarSM: string; // Antecedentes en la familia
    nivelEstresPercibido: number; // Escala 1-5
  };

  // 5. Historial de Intervenciones
  intervenciones: Intervencion[];
}
