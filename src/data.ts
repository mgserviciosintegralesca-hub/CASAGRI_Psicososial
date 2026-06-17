import { Trabajador, Familiar, Intervencion, CitaAlerta } from "./types";

/**
 * Seed data for development to demonstrate the power of the dashboard, maps, charts, 
 * family medical treatments tracker, and social intervention follow-up logic.
 */
export const INITIAL_TRABAJADORES: Trabajador[] = [
  {
    id: "TRAB-001",
    nombre: "Juan Carlos Mendoza Torres",
    cargo: "Operario de Producción II",
    departamento: "Operativo",
    edad: 34,
    lugarNacimiento: "Bogotá, Colombia",
    fechaNacimiento: "1992-05-15",
    fechaIngreso: "2019-03-10",
    escolaridad: "Técnico Medio",
    titularidad: "Técnico en Mecánica Industrial",
    telefono: "+57 (311) 456-7890",
    correo: "juan.mendoza@corporativo.com",
    createdAt: "2025-11-12T08:00:00Z",
    vivienda: {
      tipo: "Alquilada",
      tipoInmueble: "Anexo",
      materiales: "Concreto/Ladrillo",
      materialTecho: "Lámina de Zinc/Zinc",
      materialParedes: "Ladrillo/Bloque",
      materialPiso: "Cemento",
      ubicacionGeografica: "Altos de San Lorenzo, Sector Noreste, Bogotá",
      serviciosBasicos: ["Luz Eléctrica", "Alcantarillado", "Recolección de Basura"], // missing Servicio de Agua Potable constante
      aguasServidas: "Red de alcantarillado",
      condicionesPatioJardin: "Regular",
      numeroHabitaciones: 2,
      numeroBanos: 1,
      personasHabitan: 4,
      poseeMascotas: "Sí (1 perro criollo)",
      frecuenciaAgua: "Interdiario",
      requiereCisterna: true,
      poseeLetrina: false,
      conectividadRed: "Limitada (móvil)",
      mediosTransporte: ["Transporte Público", "Bicicleta"],
      observacionesVivienda: "La vivienda cuenta con filtraciones leves en paredes perimetrales. El inquilino reporta humedad en temporada de lluvias."
    },
    socioeconomia: {
      nivelIngresos: "1 Salario Mínimo",
      otrosIngresos: "No",
      egresosAproximados: "800 USD",
      aportantesGastos: "Trabajador principal (Juan Mendoza) y su cónyuge (Martha Elena Castro)",
      situacionDeuda: "Alta/Preocupante",
      personasDependientes: 3,
      observacionesSocioeconomia: "Ingresos muy limitados considerando que es el sostén económico de cuatro personas de las cuales dos son dependientes directos con padecimientos médicos."
    },
    familia: {
      miembrosConQuienesVive: 4,
      parentescosConQuienesVive: ["Esposa/o", "Hijo/a", "Madre/Padre"],
      integrantes: [
        {
          id: "FAM-001A",
          nombre: "Yolanda Torres de Mendoza",
          parentesco: "Madre",
          edad: 68,
          nivelAcademico: "Primaria",
          padecimientos: "Hipertensión severa y principio de glaucoma",
          tieneTratamiento: true
        },
        {
          id: "FAM-001B",
          nombre: "Laura Sofía Mendoza",
          parentesco: "Hijo/a",
          edad: 14,
          nivelAcademico: "Secundaria",
          padecimientos: "Asma infantil crónica",
          tieneTratamiento: false, // ALERTA: Sin tratamiento adecuado por costo de inhaladores
          trabaja: false,
          ingresoMensual: 0,
          tipoTrabajo: "No aplica"
        },
        {
          id: "FAM-001C",
          nombre: "Martha Elena Castro",
          parentesco: "Esposa/o",
          edad: 32,
          nivelAcademico: "Técnico",
          padecimientos: "Ninguno",
          tieneTratamiento: true,
          trabaja: true,
          ingresoMensual: 350,
          tipoTrabajo: "Temporal (Estilista independiente / por horas)"
        }
      ]
    },
    saludMental: {
      antecedentesPersonales: ["Ansiedad", "Estrés laboral"],
      antecedentesDetalle: "Episodios recurrentes por agobio económico ante acumulación de deudas informales.",
      recibeTratamiento: false,
      tratamientoDetalle: "Asistió a 1 consulta general pero declinó terapia por falta de tiempo libre.",
      historialFamiliarSM: "Padre con antecedentes de alcoholismo y depresión mayor.",
      nivelEstresPercibido: 4
    },
    intervenciones: [
      {
        id: "INT-001A",
        fecha: "2026-02-10",
        tipo: "Visita Domiciliaria",
        descripcion: "Se verificó la falta de acceso a agua potable constante en la comunidad. Se observa vivienda limpia en obra gris.",
        profesional: "Lic. Clara Salazar (Trabajadora Social)",
        compromisos: "Gestionar apoyo para filtro de agua doméstico y canalizar asma de Laura con EPS corporativa.",
        proximaAccion: "Verificar si EPS ya entregó los inhaladores a la menor."
      },
      {
        id: "INT-001B",
        fecha: "2026-04-18",
        tipo: "Apoyo Económico",
        descripcion: "Adjudicación de bono escolar extraordinario para matrícula de ciclo de educación secundaria de la menor.",
        profesional: "Lic. Alejandro Arango (Director Gestión Social)",
        compromisos: "Presentar recibo de matrícula y boletín de notas escolares.",
        proximaAccion: "Monitorear rendimiento escolar en julio."
      }
    ]
  },
  {
    id: "TRAB-002",
    nombre: "Amalia de los Ángeles Ruiz Rojas",
    cargo: "Analista de Atención al Cliente",
    departamento: "Talento Humano",
    edad: 28,
    lugarNacimiento: "Medellín, Colombia",
    fechaNacimiento: "1998-01-20",
    fechaIngreso: "2024-06-10",
    escolaridad: "Universitario",
    titularidad: "Licenciada en Comunicación Social",
    telefono: "+57 (315) 332-9011",
    correo: "amalia.ruiz@corporativo.com",
    createdAt: "2026-03-01T09:30:00Z",
    vivienda: {
      tipo: "Propia",
      tipoInmueble: "Apartamento",
      materiales: "Concreto/Ladrillo",
      materialTecho: "Concreto/Placa",
      materialParedes: "Ladrillo/Bloque",
      materialPiso: "Cerámica/Baldosa",
      ubicacionGeografica: "Barrio Modelo, Zona Metropolitana, Bogotá",
      serviciosBasicos: ["Servicio de Agua", "Luz Eléctrica", "La Recolección de Basura", "Alcantarillado"],
      aguasServidas: "Red de alcantarillado",
      condicionesPatioJardin: "Bueno",
      numeroHabitaciones: 3,
      numeroBanos: 2,
      personasHabitan: 2,
      poseeMascotas: "No posee",
      frecuenciaAgua: "Diario permanente",
      requiereCisterna: false,
      poseeLetrina: false,
      conectividadRed: "Buena (fibra/cable)",
      mediosTransporte: ["Transporte Público"],
      observacionesVivienda: "Estructura habitacional en excelente estado general, con servicios públicos estables y adecuados."
    },
    socioeconomia: {
      nivelIngresos: "1-2 Salarios Mínimos",
      otrosIngresos: "Sí",
      montoOtrosIngresos: "150 USD",
      egresosAproximados: "650 USD",
      aportantesGastos: "Únicamente Amalia Ruiz Rojas (Madre cabeza de hogar)",
      situacionDeuda: "Manejable",
      personasDependientes: 1,
      observacionesSocioeconomia: "La trabajadora complementa sus ingresos estables con ventas informales por catálogo. Se encuentra al día con sus deudas."
    },
    familia: {
      miembrosConQuienesVive: 2,
      parentescosConQuienesVive: ["Hijo/a"],
      integrantes: [
        {
          id: "FAM-002A",
          nombre: "Liam Mateo Ruiz Rojas",
          parentesco: "Hijo/a",
          edad: 6,
          nivelAcademico: "Sin escolaridad", // En edad preescolar
          padecimientos: "Dermatitis atópica",
          tieneTratamiento: true,
          trabaja: false,
          ingresoMensual: 0,
          tipoTrabajo: "No aplica"
        }
      ]
    },
    saludMental: {
      antecedentesPersonales: ["Ninguno"],
      antecedentesDetalle: "Sin antecedentes de consideración personal.",
      recibeTratamiento: false,
      tratamientoDetalle: "No aplica.",
      historialFamiliarSM: "Ninguno conocido.",
      nivelEstresPercibido: 2
    },
    intervenciones: [
      {
        id: "INT-002A",
        fecha: "2026-05-02",
        tipo: "Seguimiento",
        descripcion: "Llamada para orientar sobre la beca del jardín infantil corporativo para su hijo Liam.",
        profesional: "Lic. Clara Salazar (Trabajadora Social)",
        compromisos: "Trabajadora enviará los cartones de postulación.",
        proximaAccion: "Recibir documentación firmada."
      }
    ]
  },
  {
    id: "TRAB-003",
    nombre: "Héctor Fabio Benavidez Ortiz",
    cargo: "Supervisor de Logística",
    departamento: "Almacén y Logística",
    edad: 45,
    lugarNacimiento: "Cali, Colombia",
    fechaNacimiento: "1981-11-05",
    fechaIngreso: "2018-09-01",
    escolaridad: "Universitario + Especialización",
    titularidad: "Especialista en Gerencia de Operaciones Logísticas",
    telefono: "+57 (320) 123-5566",
    correo: "hector.benavidez@corporativo.com",
    createdAt: "2024-08-20T10:15:00Z",
    vivienda: {
      tipo: "Propia Hipotecada",
      tipoInmueble: "Casa",
      materiales: "Concreto/Ladrillo",
      materialTecho: "Concreto/Placa",
      materialParedes: "Ladrillo/Bloque",
      materialPiso: "Cerámica/Baldosa",
      ubicacionGeografica: "Suba Rincón, Sector Occidente, Bogotá",
      serviciosBasicos: ["Servicio de Agua", "Luz Eléctrica", "Alcantarillado", "Recolección de Basura"],
      aguasServidas: "Red de alcantarillado",
      condicionesPatioJardin: "No posee patio/jardín",
      numeroHabitaciones: 4,
      numeroBanos: 2,
      personasHabitan: 5,
      poseeMascotas: "Sí (2 gatos)",
      frecuenciaAgua: "Diario permanente",
      requiereCisterna: false,
      poseeLetrina: false,
      conectividadRed: "Buena (fibra/cable)",
      mediosTransporte: ["Vehículo Propio", "Moto Propia"],
      observacionesVivienda: "Casa unifamiliar bien conservada. Hay hacinamiento leve (5 personas en 4 habitaciones, pero solo 2 dormitorios activos/reales)."
    },
    socioeconomia: {
      nivelIngresos: "2-3 Salarios Mínimos",
      otrosIngresos: "No",
      egresosAproximados: "1600 USD",
      aportantesGastos: "Trabajador principal (Héctor Fabio) y aporte parcial del hijo mayor (Kevin Andrés)",
      situacionDeuda: "Crítica (sobreendeudado)",
      personasDependientes: 4,
      observacionesSocioeconomia: "Alta carga financiera debido a la hipoteca y tratamiento de salud no cubierto. El sobreendeudamiento genera alto estrés laboral y familiar."
    },
    familia: {
      miembrosConQuienesVive: 5,
      parentescosConQuienesVive: ["Esposa/o", "Hijo/a"],
      integrantes: [
        {
          id: "FAM-003A",
          nombre: "Yudy Alexandra Ospina",
          parentesco: "Esposa/o",
          edad: 42,
          nivelAcademico: "Bachillerato",
          padecimientos: "Depresión reactiva recurrente y migrañas",
          tieneTratamiento: false, // ALERTA: Suspendió tratamiento psiquiátrico debido a la falta de cobertura local
          trabaja: false,
          ingresoMensual: 0,
          tipoTrabajo: "No aplica (Ama de casa / labores domésticas)"
        },
        {
          id: "FAM-003B",
          nombre: "Kevin Andrés Benavidez",
          parentesco: "Hijo/a",
          edad: 18,
          nivelAcademico: "Secundaria", // ALERTA: Bachiller terminado sin acceso a educación superior (Nivel de riesgo educativo)
          padecimientos: "Ninguno",
          tieneTratamiento: true,
          trabaja: true,
          ingresoMensual: 280,
          tipoTrabajo: "Informal (Repartidor por horas domiciliario / sin contrato)"
        },
        {
          id: "FAM-003C",
          nombre: "Sara Valentina Benavidez",
          parentesco: "Hijo/a",
          edad: 12,
          nivelAcademico: "Primaria",
          padecimientos: "Ninguno",
          tieneTratamiento: true,
          trabaja: false,
          ingresoMensual: 0,
          tipoTrabajo: "No aplica"
        }
      ]
    },
    saludMental: {
      antecedentesPersonales: ["Depresión", "Estrés laboral"],
      antecedentesDetalle: "Refiere sobrecarga emocional continua debido a la salud de su esposa e hipoteca vencida del hogar.",
      recibeTratamiento: true,
      tratamientoDetalle: "Acompañamiento individual por psicología de la caja de compensación.",
      historialFamiliarSM: "Hermana con diagnóstico de Trastorno Afectivo Bipolar (TAB).",
      nivelEstresPercibido: 5
    },
    intervenciones: [
      {
        id: "INT-003A",
        fecha: "2026-03-22",
        tipo: "Sesión Psicológica",
        descripcion: "Entrevista de intervención en crisis de ansiedad en oficina corporativa.",
        profesional: "Psic. Estefanía Restrepo",
        compromisos: "Realizar ejercicios de respiración diarios y agendar cita en psiquiatría externa para su esposa.",
        proximaAccion: "Llamar el lunes a confirmar citas de su esposa."
      }
    ]
  }
];

export const INITIAL_CITAS: CitaAlerta[] = [
  {
    id: "CIT-101",
    trabajadorId: "TRAB-001",
    trabajadorNombre: "Juan Carlos Mendoza Torres",
    fecha: "2026-05-28", // near future in May 2026
    hora: "14:30",
    motivo: "Verificación de entrega de inhaladores para Laura (Asma) y evaluar filtro de agua.",
    prioridad: "Alta",
    completada: false,
    notificado: false
  },
  {
    id: "CIT-102",
    trabajadorId: "TRAB-003",
    trabajadorNombre: "Héctor Fabio Benavidez Ortiz",
    fecha: "2026-05-30",
    hora: "09:00",
    motivo: "Reunión de seguimiento financiero y reprogramación de deudas personales con cooperativa.",
    prioridad: "Media",
    completada: false,
    notificado: false
  },
  {
    id: "CIT-103",
    trabajadorId: "TRAB-002",
    trabajadorNombre: "Amalia de los Ángeles Ruiz Rojas",
    fecha: "2026-06-05",
    hora: "11:00",
    motivo: "Visita domiciliaria para complementar datos de vivienda e incorporación de perfil educativo.",
    prioridad: "Baja",
    completada: false,
    notificado: false
  }
];
