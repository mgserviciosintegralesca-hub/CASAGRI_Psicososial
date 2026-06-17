import React, { useState } from 'react';
import { Plus, Trash2, Home, Heart, BookOpen, DollarSign, User, ShieldCheck } from 'lucide-react';
import { Trabajador, Familiar } from '../types';

interface FormTrabajadorProps {
  onSave: (trabajador: Trabajador) => void;
  onCancel: () => void;
  existingTrabajador?: Trabajador | null;
}

export default function FormTrabajador({ onSave, onCancel, existingTrabajador }: FormTrabajadorProps) {
  // Personal inputs
  const [id, setId] = useState(existingTrabajador?.id || '');
  const [nombre, setNombre] = useState(existingTrabajador?.nombre || '');
  const [cargo, setCargo] = useState(existingTrabajador?.cargo || '');
  const [departamento, setDepartamento] = useState(existingTrabajador?.departamento || '');
  const [edad, setEdad] = useState<number>(existingTrabajador?.edad || 30);
  const [lugarNacimiento, setLugarNacimiento] = useState(existingTrabajador?.lugarNacimiento || '');
  const [fechaNacimiento, setFechaNacimiento] = useState(existingTrabajador?.fechaNacimiento || '');
  const [fechaIngreso, setFechaIngreso] = useState(existingTrabajador?.fechaIngreso || '');
  const [telefono, setTelefono] = useState(existingTrabajador?.telefono || '');
  const [correo, setCorreo] = useState(existingTrabajador?.correo || '');
  const [escolaridad, setEscolaridad] = useState(existingTrabajador?.escolaridad || '');
  const [titularidad, setTitularidad] = useState(existingTrabajador?.titularidad || '');

  // Helper functions for automatic calculation
  const getCalculatedAge = (birthDateString: string): number => {
    if (!birthDateString) return 0;
    const today = new Date();
    const birthDate = new Date(birthDateString);
    let calculated = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      calculated--;
    }
    return isNaN(calculated) ? 0 : Math.max(0, calculated);
  };

  const handleBirthDateChange = (dateVal: string) => {
    setFechaNacimiento(dateVal);
    const newAge = getCalculatedAge(dateVal);
    if (newAge > 0) {
      setEdad(newAge);
    }
  };

  const getCalculatedSeniority = (entryDateString: string): string => {
    if (!entryDateString) return 'No definida';
    const today = new Date();
    const entryDate = new Date(entryDateString);
    if (isNaN(entryDate.getTime())) return 'Fecha inválida';
    
    let years = today.getFullYear() - entryDate.getFullYear();
    let months = today.getMonth() - entryDate.getMonth();
    
    if (months < 0 || (months === 0 && today.getDate() < entryDate.getDate())) {
      years--;
      months += 12;
    }
    if (today.getDate() < entryDate.getDate()) {
      months--;
    }
    if (months < 0) {
      months = 11;
    }
    
    if (years < 0) return 'Fecha futura';
    if (years === 0) {
      if (months === 0) return 'Reciente (Menos de un mes)';
      return `${months} ${months === 1 ? 'mes' : 'meses'}`;
    }
    if (months === 0) {
      return `${years} ${years === 1 ? 'año' : 'años'}`;
    }
    return `${years} ${years === 1 ? 'año' : 'años'} y ${months} ${months === 1 ? 'mes' : 'meses'}`;
  };

  // Section 1: Vivienda
  const [tipoVivienda, setTipoVivienda] = useState(existingTrabajador?.vivienda.tipo || 'Alquilada');
  const [tipoInmueble, setTipoInmueble] = useState(existingTrabajador?.vivienda.tipoInmueble || 'Casa');
  const [materiales, setMateriales] = useState(existingTrabajador?.vivienda.materiales || 'Concreto/Ladrillo');
  const [materialTecho, setMaterialTecho] = useState(existingTrabajador?.vivienda.materialTecho || 'Tejas');
  const [materialParedes, setMaterialParedes] = useState(existingTrabajador?.vivienda.materialParedes || 'Ladrillo/Bloque');
  const [materialPiso, setMaterialPiso] = useState(existingTrabajador?.vivienda.materialPiso || 'Cement');
  const [ubicacionGeografica, setUbicacionGeografica] = useState(existingTrabajador?.vivienda.ubicacionGeografica || '');
  const [parroquia, setParroquia] = useState(existingTrabajador?.vivienda.parroquia || '');
  const [municipio, setMunicipio] = useState(existingTrabajador?.vivienda.municipio || '');
  const [ciudad, setCiudad] = useState(existingTrabajador?.vivienda.ciudad || '');
  const [estado, setEstado] = useState(existingTrabajador?.vivienda.estado || '');
  const [serviciosConstantes, setServiciosConstantes] = useState<string[]>(existingTrabajador?.vivienda.serviciosBasicos || ['Luz Eléctrica']);
  const [aguasServidas, setAguasServidas] = useState(existingTrabajador?.vivienda.aguasServidas || 'Red de alcantarillado');
  const [condicionesPatioJardin, setCondicionesPatioJardin] = useState(existingTrabajador?.vivienda.condicionesPatioJardin || 'Excelente');
  const [numeroHabitaciones, setNumeroHabitaciones] = useState<number>(existingTrabajador?.vivienda.numeroHabitaciones || 2);
  const [numeroBanos, setNumeroBanos] = useState<number>(existingTrabajador?.vivienda.numeroBanos || 1);
  const [personasHabitan, setPersonasHabitan] = useState<number>(existingTrabajador?.vivienda.personasHabitan || 3);
  const [poseeMascotas, setPoseeMascotas] = useState(existingTrabajador?.vivienda.poseeMascotas || 'No posee');
  const [frecuenciaAgua, setFrecuenciaAgua] = useState(existingTrabajador?.vivienda.frecuenciaAgua || 'Diario permanente');
  const [requiereCisterna, setRequiereCisterna] = useState<boolean>(existingTrabajador?.vivienda.requiereCisterna || false);
  const [poseeLetrina, setPoseeLetrina] = useState<boolean>(existingTrabajador?.vivienda.poseeLetrina || false);
  const [conectividad, setConectividad] = useState(existingTrabajador?.vivienda.conectividadRed || 'Buena (fibra/cable)');
  const [transporte, setTransporte] = useState<string[]>(existingTrabajador?.vivienda.mediosTransporte || ['Transporte Público']);
  const [observacionesVivienda, setObservacionesVivienda] = useState(existingTrabajador?.vivienda.observacionesVivienda || '');

  // Section 2: Socioeconomía
  const [nivelIngresos, setNivelIngresos] = useState(existingTrabajador?.socioeconomia.nivelIngresos || '1 Salario Mínimo');
  const [isManualIngreso, setIsManualIngreso] = useState(existingTrabajador ? !['Menos del Mínimo', '1 Salario Mínimo', '1-2 Salarios Mínimos', '2-3 Salarios Mínimos', 'Más de 4 Salarios Mínimos'].includes(existingTrabajador.socioeconomia.nivelIngresos) : false);
  const initialOtrosIngresos = existingTrabajador?.socioeconomia.otrosIngresos || 'No';
  const hasOtros = initialOtrosIngresos.trim() !== '' && initialOtrosIngresos.toLowerCase() !== 'no';
  const [otrosIngresos, setOtrosIngresos] = useState(hasOtros ? 'Sí' : 'No');
  const [montoOtrosIngresos, setMontoOtrosIngresos] = useState(
    existingTrabajador?.socioeconomia.montoOtrosIngresos || 
    (hasOtros ? initialOtrosIngresos.replace(/^Sí\s*\(?|\)?$/gi, '').trim() : '')
  );
  const [egresos, setEgresos] = useState(existingTrabajador?.socioeconomia.egresosAproximados || '');
  const [aportantesGastos, setAportantesGastos] = useState(existingTrabajador?.socioeconomia.aportantesGastos || '');
  const [estadoDeuda, setEstadoDeuda] = useState(existingTrabajador?.socioeconomia.situacionDeuda || 'Ninguna');
  const [personasDependientes, setPersonasDependientes] = useState<number>(existingTrabajador?.socioeconomia.personasDependientes || 0);
  const [observacionesSocioeconomia, setObservacionesSocioeconomia] = useState(existingTrabajador?.socioeconomia.observacionesSocioeconomia || '');

  // Section 3: Familia
  const [viveConCantidad, setViveConCantidad] = useState<number>(existingTrabajador?.familia.miembrosConQuienesVive || 1);
  const [quienesViveList, setQuienesViveList] = useState<string[]>(existingTrabajador?.familia.parentescosConQuienesVive || []);
  const [familiares, setFamiliares] = useState<Familiar[]>(existingTrabajador?.familia.integrantes || []);

  // Section 4: Salud mental
  const [antecedentesPersonales, setAntecedentesPersonales] = useState<string[]>(existingTrabajador?.saludMental.antecedentesPersonales || ['Ninguno']);
  const [antecedentesDetalle, setAntecedentesDetalle] = useState(existingTrabajador?.saludMental.antecedentesDetalle || '');
  const [recibeTratamiento, setRecibeTratamiento] = useState<boolean>(existingTrabajador?.saludMental.recibeTratamiento || false);
  const [tratamientoDetalle, setTratamientoDetalle] = useState(existingTrabajador?.saludMental.tratamientoDetalle || '');
  const [historialFamiliarSM, setHistorialFamiliarSM] = useState(existingTrabajador?.saludMental.historialFamiliarSM || '');
  const [nivelEstres, setNivelEstres] = useState<number>(existingTrabajador?.saludMental.nivelEstresPercibido || 3);

  // Helper values for adding family member direct row
  const [famNombre, setFamNombre] = useState('');
  const [famParentesco, setFamParentesco] = useState('Hijo/a');
  const [famEdad, setFamEdad] = useState<number>(10);
  const [famAcademico, setFamAcademico] = useState('Primaria');
  const [famPadecimiento, setFamPadecimiento] = useState('');
  const [famTieneTratamiento, setFamTieneTratamiento] = useState<boolean>(true);
  const [famTratamientoIndeterminado, setFamTratamientoIndeterminado] = useState<boolean>(false);
  const [famTrabaja, setFamTrabaja] = useState<boolean>(false);
  const [famIngresoMensual, setFamIngresoMensual] = useState<number>(0);
  const [famTipoTrabajo, setFamTipoTrabajo] = useState('No aplica');
  const [famCursaEstudios, setFamCursaEstudios] = useState<boolean>(false);
  const [famTipoEstudios, setFamTipoEstudios] = useState('');

  const [tratamientoIndeterminado, setTratamientoIndeterminado] = useState<boolean>(existingTrabajador?.saludMental.tratamientoIndeterminado || false);

  const [famError, setFamError] = useState('');
  const [submitError, setSubmitError] = useState('');

  const handleAddFamiliar = () => {
    if (!famNombre.trim()) {
      setFamError("Por favor indique el nombre del integrante familiar.");
      return;
    }
    setFamError('');
    const nuevo: Familiar = {
      id: "FAM_" + Date.now(),
      nombre: famNombre.trim(),
      parentesco: famParentesco,
      edad: famEdad,
      nivelAcademico: famAcademico,
      padecimientos: famPadecimiento.trim() || "Ninguno",
      tieneTratamiento: famTieneTratamiento,
      trabaja: famTrabaja,
      ingresoMensual: famTrabaja ? famIngresoMensual : 0,
      tipoTrabajo: famTrabaja ? famTipoTrabajo : 'No aplica',
      tratamientoIndeterminado: famTieneTratamiento ? famTratamientoIndeterminado : false,
      cursaEstudios: famCursaEstudios,
      tipoEstudios: famCursaEstudios ? famTipoEstudios.trim() : ''
    };
    setFamiliares([...familiares, nuevo]);
    setFamNombre('');
    setFamPadecimiento('');
    setFamTrabaja(false);
    setFamIngresoMensual(0);
    setFamTipoTrabajo('No aplica');
    setFamTratamientoIndeterminado(false);
    setFamCursaEstudios(false);
    setFamTipoEstudios('');
  };

  const handleRemoveFamiliar = (famId: string) => {
    setFamiliares(familiares.filter(f => f.id !== famId));
  };

  const toggleService = (srv: string) => {
    if (serviciosConstantes.includes(srv)) {
      setServiciosConstantes(serviciosConstantes.filter(s => s !== srv));
    } else {
      setServiciosConstantes([...serviciosConstantes, srv]);
    }
  };

  const toggleTransport = (t: string) => {
    if (transporte.includes(t)) {
      setTransporte(transporte.filter(item => item !== t));
    } else {
      setTransporte([...transporte, t]);
    }
  };

  const toggleMentalSymptom = (sym: string) => {
    if (antecedentesPersonales.includes(sym)) {
      setAntecedentesPersonales(antecedentesPersonales.filter(item => item !== sym));
    } else {
      // If we select 'Ninguno', clear other choices, or vice-versa
      if (sym === 'Ninguno') {
        setAntecedentesPersonales(['Ninguno']);
      } else {
        const filtrado = deconstructNinguno(antecedentesPersonales);
        setAntecedentesPersonales([...filtrado, sym]);
      }
    }
  };

  const deconstructNinguno = (arr: string[]) => {
    return arr.filter(item => item !== 'Ninguno');
  };

  const toggleQuienesVive = (p: string) => {
    if (quienesViveList.includes(p)) {
      setQuienesViveList(quienesViveList.filter(item => item !== p));
    } else {
      setQuienesViveList([...quienesViveList, p]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !nombre || !cargo || !departamento) {
      setSubmitError("Por favor complete los datos bases obligatorios en la Sección I: Datos de Identificación (Identificador, Nombre, Cargo y Departamento)");
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setSubmitError('');

    const t: Trabajador = {
      id: id.trim().toUpperCase(),
      nombre: nombre.trim(),
      cargo: cargo.trim(),
      departamento: departamento.trim(),
      edad: Number(edad),
      lugarNacimiento: lugarNacimiento.trim(),
      fechaNacimiento: fechaNacimiento,
      fechaIngreso: fechaIngreso,
      telefono: telefono.trim(),
      correo: correo.trim(),
      escolaridad: escolaridad,
      titularidad: titularidad.trim(),
      createdAt: existingTrabajador?.createdAt || new Date().toISOString(),
      vivienda: {
        tipo: tipoVivienda,
        tipoInmueble,
        materiales,
        materialTecho,
        materialParedes,
        materialPiso,
        ubicacionGeografica: ubicacionGeografica.trim(),
        parroquia: parroquia.trim(),
        municipio: municipio.trim(),
        ciudad: ciudad.trim(),
        estado: estado.trim(),
        serviciosBasicos: serviciosConstantes,
        aguasServidas,
        condicionesPatioJardin,
        numeroHabitaciones: Number(numeroHabitaciones),
        numeroBanos: Number(numeroBanos),
        personasHabitan: Number(personasHabitan),
        poseeMascotas: poseeMascotas.trim(),
        frecuenciaAgua,
        requiereCisterna,
        poseeLetrina,
        conectividadRed: conectividad,
        mediosTransporte: transporte,
        observacionesVivienda: observacionesVivienda.trim()
      },
      socioeconomia: {
        nivelIngresos,
        otrosIngresos,
        montoOtrosIngresos: otrosIngresos === 'Sí' ? montoOtrosIngresos.trim() : '',
        egresosAproximados: egresos.trim(),
        aportantesGastos: aportantesGastos.trim(),
        situacionDeuda: estadoDeuda,
        personasDependientes: Number(personasDependientes),
        observacionesSocioeconomia: observacionesSocioeconomia.trim()
      },
      familia: {
        miembrosConQuienesVive: Number(viveConCantidad),
        parentescosConQuienesVive: quienesViveList,
        integrantes: familiares
      },
      saludMental: {
        antecedentesPersonales,
        antecedentesDetalle: antecedentesDetalle.trim(),
        recibeTratamiento,
        tratamientoDetalle: tratamientoDetalle.trim(),
        tratamientoIndeterminado: recibeTratamiento ? tratamientoIndeterminado : false,
        historialFamiliarSM: historialFamiliarSM.trim(),
        nivelEstresPercibido: Number(nivelEstres)
      },
      intervenciones: existingTrabajador?.intervenciones || []
    };

    onSave(t);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl mx-auto pb-16">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            {existingTrabajador ? "Editar Expediente de Trabajador" : "Registrar Nuevo Trabajador"}
          </h2>
          <p className="text-xs text-slate-500">Formulario integrado de factores socioeconómicos, habitacionales y salud psicosocial</p>
        </div>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors border border-slate-200"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all shadow-md flex items-center gap-1.5"
          >
            <ShieldCheck className="w-4 h-4" />
            Guardar y Encriptar Expediente
          </button>
        </div>
      </div>

      {submitError && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-xs rounded-2xl p-4 font-semibold flex items-center gap-2 animate-pulse shadow-sm">
          <span>⚠️ {submitError}</span>
        </div>
      )}

      {/* SECCIÓN 1: DATOS GENERALES */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-4">
        <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-widest flex items-center gap-2">
          <User className="w-4 h-4" />
          I. Datos Básicos Generales y de Identificación
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Cédula o ID de Trabajador *</label>
            <input
              type="text"
              required
              disabled={!!existingTrabajador}
              value={id}
              onChange={(e) => setId(e.target.value)}
              placeholder="Ej: COL-10023456"
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors disabled:opacity-50"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Nombre Completo *</label>
            <input
              type="text"
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej: Juan Carlos Mendoza Torres"
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Cargo / Puesto de Trabajo *</label>
            <input
              type="text"
              required
              value={cargo}
              onChange={(e) => setCargo(e.target.value)}
              placeholder="Ej: Operario de Caldera"
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Departamento / Área Laboral *</label>
            <select
              required
              value={departamento}
              onChange={(e) => setDepartamento(e.target.value)}
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            >
              <option value="">-- Seleccionar --</option>
              <option value="Administración y Contabilidad">Administración y Contabilidad</option>
              <option value="Almacén y Logística">Almacén y Logística</option>
              <option value="Auditoría e Inventario">Auditoría e Inventario</option>
              <option value="Compras Nacionales">Compras Nacionales</option>
              <option value="Compras Internacionales">Compras Internacionales</option>
              <option value="Legal">Legal</option>
              <option value="Operativo">Operativo</option>
              <option value="Presidencia">Presidencia</option>
              <option value="Proyectos y Mejoras Continuas">Proyectos y Mejoras Continuas</option>
              <option value="Sistema y TI">Sistema y TI</option>
              <option value="Talento Humano">Talento Humano</option>
              <option value="Ventas">Ventas</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Lugar de Nacimiento</label>
            <input
              type="text"
              value={lugarNacimiento}
              onChange={(e) => setLugarNacimiento(e.target.value)}
              placeholder="Ej: Barquisimeto, Lara"
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Fecha de Nacimiento *</label>
            <input
              type="date"
              value={fechaNacimiento}
              onChange={(e) => handleBirthDateChange(e.target.value)}
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Edad Calculada (Años)</label>
            <div className="w-full bg-indigo-50/50 border border-indigo-100 rounded-xl p-2.5 text-xs text-indigo-700 font-bold flex items-center justify-between">
              <span>{edad > 0 ? `${edad} años` : 'Ingrese fecha de nacimiento'}</span>
              <span className="text-[10px] text-indigo-500 font-normal">Auto-calculado</span>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Fecha de Ingreso a la Empresa *</label>
            <input
              type="date"
              value={fechaIngreso}
              onChange={(e) => setFechaIngreso(e.target.value)}
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Antigüedad en la Empresa</label>
            <div className="w-full bg-emerald-50/50 border border-emerald-100 rounded-xl p-2.5 text-xs text-emerald-800 font-bold flex items-center justify-between">
              <span>{fechaIngreso ? getCalculatedSeniority(fechaIngreso) : 'Ingrese fecha de ingreso'}</span>
              <span className="text-[10px] text-emerald-600 font-normal">Auto-calculado</span>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Teléfono de Contacto</label>
            <input
              type="tel"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              placeholder="Ej: +57 (311) 500-4411"
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Correo Electrónico Corporativo / Personal</label>
            <input
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="juan@ejemplo.com"
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Escolaridad / Grado de Instrucción</label>
            <select
              value={escolaridad}
              onChange={(e) => setEscolaridad(e.target.value)}
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            >
              <option value="">-- Seleccionar --</option>
              <option value="Primaria">Primaria</option>
              <option value="Bachiller">Bachiller</option>
              <option value="Técnico Medio">Técnico Medio</option>
              <option value="T.S.U">T.S.U</option>
              <option value="Universitario">Universitario</option>
              <option value="Universitario + Especialización">Universitario + Especialización</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Titularidad / Especialidad (Título obtenido)</label>
            <input
              type="text"
              value={titularidad}
              onChange={(e) => setTitularidad(e.target.value)}
              placeholder="Ej: Lic. en Administración, Técnico en Soldadura"
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            />
          </div>
        </div>
      </div>

      {/* SECCIÓN 2: VIVIENDA, SERVICIOS Y TRANSPORTE */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-4">
        <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-widest flex items-center gap-2">
          <Home className="w-4 h-4" />
          II. Situación Socioambiental, Habitacional y Geográfica
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <h4 className="sm:col-span-2 lg:col-span-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Detalle de Ubicación Geográfica</h4>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">Estado</label>
              <input
                type="text"
                value={estado}
                onChange={(e) => setEstado(e.target.value)}
                placeholder="Ej: Lara"
                className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">Ciudad</label>
              <input
                type="text"
                value={ciudad}
                onChange={(e) => setCiudad(e.target.value)}
                placeholder="Ej: Barquisimeto"
                className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">Municipio</label>
              <input
                type="text"
                value={municipio}
                onChange={(e) => setMunicipio(e.target.value)}
                placeholder="Ej: Iribarren"
                className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">Parroquia</label>
              <input
                type="text"
                value={parroquia}
                onChange={(e) => setParroquia(e.target.value)}
                placeholder="Ej: Catedral"
                className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Ubicación Geográfica en el Sector (Dirección / Detalle)</label>
            <input
              type="text"
              value={ubicacionGeografica}
              onChange={(e) => setUbicacionGeografica(e.target.value)}
              placeholder="Ej: Barrio San Rafael, Comuna 4, Zona de colinas planas"
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1 font-sans">Tipo de Tenencia de Vivienda</label>
            <select
              value={tipoVivienda}
              onChange={(e) => setTipoVivienda(e.target.value)}
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            >
              <option value="Alquilada">Alquilada</option>
              <option value="Propia">Propia</option>
              <option value="Propia Hipotecada">Propia Hipotecada</option>
              <option value="Familiar Cedida /Prestada">Familiar Cedida /Prestada</option>
              <option value="Asentamiento Informal o Zona de alto riesgo Geológico">Asentamiento Informal o Zona de alto riesgo Geológico</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1 font-sans">Tipo de Inmueble (Clase de Vivienda)</label>
            <select
              value={tipoInmueble}
              onChange={(e) => setTipoInmueble(e.target.value)}
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            >
              <option value="Casa">Casa unifamiliar</option>
              <option value="Apartamento">Apartamento / Condominio</option>
              <option value="Residencia">Residencia o Quinta</option>
              <option value="Anexo">Anexo o Habitación independiente</option>
              <option value="Rancho">Rancho o Vivienda informal improvisada</option>
            </select>
          </div>
          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <h4 className="md:col-span-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Desglose de Materiales de Construcción</h4>
            
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Material de Techo</label>
              <select
                value={materialTecho}
                onChange={(e) => setMaterialTecho(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="Tejas">Tejas (Arcilla/Fibrocemento)</option>
                <option value="Concreto/Placa">Placa de Concreto / Losa</option>
                <option value="Lámina de Zinc/Zinc">Láminas de Zinc / Metal</option>
                <option value="Eternit">Eternit / Fibrocemento corriente</option>
                <option value="Paja/Palma">Techo de Paja / Palma / Caña</option>
                <option value="Desecho/Precaris">Desecho (Cartón, Plástico, Madera simple)</option>
                <option value="Otro">Otro material</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Material de Paredes</label>
              <select
                value={materialParedes}
                onChange={(e) => setMaterialParedes(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="Ladrillo/Bloque">Ladrillo, Bloque, Piedra, Concreto</option>
                <option value="Madera/Tabla">Madera cepillada, Tabla o Prefabricado</option>
                <option value="Adobe">Adobe / Tapia pisada</option>
                <option value="Bahareque">Bahareque / Quincha (Caña y barro)</option>
                <option value="Lámina de Zinc/Metal">Láminas de zinc, asbesto o metal</option>
                <option value="Desecho">Precaria (Cartón, plástico, desecho)</option>
                <option value="Otro">Otro material</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Material de Pisos</label>
              <select
                value={materialPiso}
                onChange={(e) => setMaterialPiso(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="Cerámica/Baldosa">Cerámica, Baldosa, Gren, Mármol</option>
                <option value="Cemento">Cemento pulido / Concreto rústico</option>
                <option value="Madera">Madera estructurada / Machimbre</option>
                <option value="Ladrillo">Ladrillo de piso</option>
                <option value="Tierra">Tierra apisonada</option>
                <option value="Otro">Otro material</option>
              </select>
            </div>
          </div>

          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <h4 className="md:col-span-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Distribución Interna y Convivencia</h4>
            
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Nº de Habitaciones</label>
              <input
                type="number"
                min="1"
                max="25"
                value={numeroHabitaciones}
                onChange={(e) => setNumeroHabitaciones(Number(e.target.value))}
                className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Nº de Baños</label>
              <input
                type="number"
                min="0"
                max="15"
                value={numeroBanos}
                onChange={(e) => setNumeroBanos(Number(e.target.value))}
                className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Personas que Habitan</label>
              <input
                type="number"
                min="1"
                max="50"
                value={personasHabitan}
                onChange={(e) => setPersonasHabitan(Number(e.target.value))}
                className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">¿Posee Mascotas?</label>
              <input
                type="text"
                value={poseeMascotas}
                onChange={(e) => setPoseeMascotas(e.target.value)}
                placeholder="Ej: Sí (2 perros) o No posee"
                className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50/50 p-4 rounded-xl border border-slate-100">
            <h4 className="md:col-span-2 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Agua Potable, Aguas Servidas y Sanitación</h4>
            
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Frecuencia de abastecimiento de agua</label>
              <select
                value={frecuenciaAgua}
                onChange={(e) => setFrecuenciaAgua(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="Diario permanente">Diario Permanente (Red continua)</option>
                <option value="Diario por horas">Diario por Horas (Tandeo / Red intermitente)</option>
                <option value="Interdiario">Interdiario (Cada 2 días)</option>
                <option value="Semanal">Semanal (1 o 2 veces por semana)</option>
                <option value="Ocasional">Ocasional / Mensual / Inestable</option>
                <option value="Sin agua directa">Sin conexión al acueducto</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Servicio de Aguas Servidas (Evacuación)</label>
              <select
                value={aguasServidas}
                onChange={(e) => setAguasServidas(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="Red de alcantarillado">Red de Alcantarillado Público</option>
                <option value="Pozo séptico">Pozo Séptico Autorizado</option>
                <option value="Pozo ciego">Pozo Ciego / Fosa simple</option>
                <option value="Letrina">Letrina (Conectada o seca)</option>
                <option value="Descarga directa / Sin alcantarillado">Descarga Directa a Cuerpo de Agua (Río/Quebrada/Calle)</option>
              </select>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="requiereCisterna"
                checked={requiereCisterna}
                onChange={(e) => setRequiereCisterna(e.target.checked)}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
              />
              <label htmlFor="requiereCisterna" className="text-xs text-slate-700 font-semibold cursor-pointer">
                Requiere abastecimiento por camión cisterna
              </label>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="poseeLetrina"
                checked={poseeLetrina}
                onChange={(e) => setPoseeLetrina(e.target.checked)}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
              />
              <label htmlFor="poseeLetrina" className="text-xs text-slate-700 font-semibold cursor-pointer">
                Usa sistema de Letrina en el inmueble
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Condiciones de Patio y/o Jardín</label>
            <select
              value={condicionesPatioJardin}
              onChange={(e) => setCondicionesPatioJardin(e.target.value)}
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            >
              <option value="Excelente">Excelente (Mantenido, limpio, pavimentado/sembrado)</option>
              <option value="Bueno">Bueno (Limpio y seguro para recreación o animales)</option>
              <option value="Regular">Regular (Falta de mantenimiento leve o desorden menor)</option>
              <option value="Mal estado">Mal Estado (Presencia de plagas, escombros o aguas estancadas)</option>
              <option value="No posee patio/jardín">No cuenta con Patio / Jardín</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1 font-sans">Estatus de Conectividad a Internet en el Hogar</label>
            <select
              value={conectividad}
              onChange={(e) => setConectividad(e.target.value)}
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            >
              <option value="Buena (fibra/cable)">Buena (Fibra Óptica / Cable estable)</option>
              <option value="Regular (ADSL/Inalámbrico)">Regular (ADSL / Inalámbrico intermitente)</option>
              <option value="Limitada (móvil)">Limitada (Solo datos móviles en celular)</option>
              <option value="Sin conectividad">Sin Acceso a Red de Internet</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">Acceso a Servicios Públicos Constantes</label>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {['Servicio de Agua', 'Luz Eléctrica', 'Alcantarillado', 'Recolección de Basura', 'Gas de Red'].map(srv => {
                const hasSrv = serviciosConstantes.includes(srv);
                return (
                  <button
                    key={srv}
                    type="button"
                    onClick={() => toggleService(srv)}
                    className={`p-2.5 rounded-lg border text-left flex items-center gap-2 transition-all ${
                      hasSrv ? 'bg-indigo-50 text-indigo-700 border-indigo-200 font-medium' : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${hasSrv ? 'bg-indigo-600' : 'bg-slate-300'}`} />
                    {srv}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">Medio de Transporte para el traslado a su lugar de trabajo</label>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                'Transporte Público', 
                'Vehículo Propio', 
                'A Pie', 
                'Bicicleta', 
                'Moto Propia', 
                'Mototaxi', 
                'Taxi', 
                'Transporte de la Empresa'
              ].map(t => {
                const hasT = transporte.includes(t);
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => toggleTransport(t)}
                    className={`p-2.5 rounded-lg border text-left flex items-center gap-2 transition-all ${
                      hasT ? 'bg-emerald-50 text-emerald-700 border-emerald-200 font-medium' : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${hasT ? 'bg-emerald-600' : 'bg-slate-300'}`} />
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-2 border-t border-slate-100 pt-5 mt-2">
            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">
              Observaciones Socioambientales, Habitacionales y de Entorno
            </label>
            <textarea
              rows={3}
              value={observacionesVivienda}
              onChange={(e) => setObservacionesVivienda(e.target.value)}
              placeholder="Describa aspectos observados relevantes como calidad física de la estructura, problemas de humedad, ventilación, hacinamiento, nivel de riesgo geográfico o cualquier particularidad del habitáculo..."
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-3 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            />
          </div>
        </div>
      </div>

      {/* SECCIÓN 3: COMPOSICIÓN SOCIOECONÓMICA Y DEUDAS */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-4">
        <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-widest flex items-center gap-2">
          <DollarSign className="w-4 h-4" />
          III. Estructura Socioeconómica, Ingresos y Deudas
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-semibold text-slate-600 font-sans">Rango de Ingresos Mensuales</label>
              <button
                type="button"
                onClick={() => {
                  setIsManualIngreso(!isManualIngreso);
                  if (!isManualIngreso) {
                    setNivelIngresos("400 USD - 600 USD");
                  } else {
                    setNivelIngresos("1 Salario Mínimo");
                  }
                }}
                className="text-[10px] text-indigo-600 hover:text-indigo-800 font-bold transition-colors"
                id="btn-toggle-ingreso-manual"
              >
                {isManualIngreso ? "📋 Usar preestablecido" : "✍️ Rango manual"}
              </button>
            </div>
            {isManualIngreso ? (
              <input
                type="text"
                value={nivelIngresos}
                onChange={(e) => setNivelIngresos(e.target.value)}
                placeholder="Ej: 500 USD - 800 USD"
                className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
                id="input-nivel-ingresos-manual"
              />
            ) : (
              <select
                value={nivelIngresos}
                onChange={(e) => setNivelIngresos(e.target.value)}
                className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
                id="select-nivel-ingresos"
              >
                <option value="Menos del Mínimo">Menos del Mínimo Nacional</option>
                <option value="1 Salario Mínimo">1 Salario Mínimo General</option>
                <option value="1-2 Salarios Mínimos">De 1 a 2 Salarios Mínimos</option>
                <option value="2-3 Salarios Mínimos">De 2 a 3 Salarios Mínimos</option>
                <option value="Más de 4 Salarios Mínimos">Más de 4 Salarios Mínimos</option>
              </select>
            )}
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Egresos / Gastos Mensuales Estimados</label>
            <input
              type="text"
              value={egresos}
              onChange={(e) => setEgresos(e.target.value)}
              placeholder="Ej: 900 USD o Equivalente local"
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            />
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">¿Posee Otros Ingresos Complementarios? *</label>
              <select
                value={otrosIngresos === 'Sí' || otrosIngresos === 'Si' ? 'Sí' : 'No'}
                onChange={(e) => {
                  setOtrosIngresos(e.target.value);
                  if (e.target.value === 'No') {
                    setMontoOtrosIngresos('');
                  }
                }}
                className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
              >
                <option value="No">No</option>
                <option value="Sí">Sí</option>
              </select>
            </div>
            {(otrosIngresos === 'Sí' || otrosIngresos === 'Si') && (
              <div className="animate-in fade-in slide-in-from-top-1 duration-200">
                <label className="block text-xs font-semibold text-indigo-600 mb-1">Monto Aproximado y Concepto *</label>
                <input
                  type="text"
                  required
                  value={montoOtrosIngresos}
                  onChange={(e) => setMontoOtrosIngresos(e.target.value)}
                  placeholder="Ej: 150 USD (Venta de catálogo, artesanías, etc.)"
                  className="w-full bg-slate-50 focus:bg-white border border-indigo-100 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
                />
              </div>
            )}
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Situación de Apalancamiento / Deudas</label>
            <select
              value={estadoDeuda}
              onChange={(e) => setEstadoDeuda(e.target.value)}
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            >
              <option value="Ninguna">Ninguna Deuda Activa</option>
              <option value="Manejable">Manejable (Bajas tasas o cuota pequeña)</option>
              <option value="Alta/Preocupante">Preocupante (Múltiples créditos o atraso menor)</option>
              <option value="Crítica (sobreendeudado)">Crítica (Sobreendeudamiento informal / 'Gota a gota')</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Cantidad de Dependientes Financieros</label>
            <input
              type="number"
              min="0"
              max="20"
              value={personasDependientes}
              onChange={(e) => setPersonasDependientes(Number(e.target.value))}
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Aportantes a los Gastos de la Vivienda</label>
            <input
              type="text"
              value={aportantesGastos}
              onChange={(e) => setAportantesGastos(e.target.value)}
              placeholder="Ej: Trabajador y cónyuge / Solo el trabajador"
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            />
          </div>

          <div className="md:col-span-3 border-t border-slate-100 pt-5 mt-2">
            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">
              Observaciones de la Estructura Socioeconómica, Ingresos y Deudas
            </label>
            <textarea
              rows={3}
              value={observacionesSocioeconomia}
              onChange={(e) => setObservacionesSocioeconomia(e.target.value)}
              placeholder="Describa aspectos observados sobre cobertura de necesidades básicas, asimetrías de ingresos vs egresos, detalles de deudas contraídas, estabilidad económica o cualquier particularidad financiera..."
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-3 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            />
          </div>
        </div>
      </div>

      {/* SECCIÓN 4: COMPOSICIÓN DEL CUADRO FAMILIAR, ESCOLARIDAD Y SALUD CRÓNICA */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-4">
        <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-widest flex items-center gap-2">
          <BookOpen className="w-4 h-4" />
          IV. Cuadro Familiar, Escolaridad y Tratamiento de Salud de Integrantes
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">¿Con cuántos familiares reside en el hogar? *</label>
            <input
              type="number"
              min="0"
              value={viveConCantidad}
              onChange={(e) => setViveConCantidad(Number(e.target.value))}
              className="w-full bg-white border border-slate-200 rounded-xl p-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">Composición residencial directa (Marcar los que aplican)</label>
            <div className="flex flex-wrap gap-2 text-[10px]">
              {['Esposa/o', 'Hijo/a', 'Madre/Padre', 'Gente Externa/Tíos', 'Vive Solo'].map(p => {
                const checked = quienesViveList.includes(p);
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => toggleQuienesVive(p)}
                    className={`p-1.5 px-3 rounded-full border transition-all ${
                      checked ? 'bg-indigo-600 text-white border-indigo-600 font-semibold' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dynamic familiar registry form */}
        <div className="space-y-3 pt-2">
          <h4 className="text-xs font-bold text-slate-700">Agregar Integrantes al Cruce Familiar Integrado</h4>
          <p className="text-[11px] text-slate-400">
            Anota los datos académicos de tus hijos/padres para buscar factores de deserción educativa y padecimientos que requieran tratamiento:
          </p>

          <div className="bg-slate-50/50 p-4 border border-slate-100 rounded-xl grid grid-cols-1 md:grid-cols-6 gap-3 items-end">
            {famError && (
              <div className="col-span-1 md:col-span-6 bg-red-50 border border-red-100 rounded-lg p-2.5 text-xs text-red-700 font-semibold mb-1">
                ⚠️ {famError}
              </div>
            )}
            <div className="md:col-span-2">
              <label className="block text-[10px] font-semibold text-slate-500 mb-1">Nombre del Integrante</label>
              <input
                type="text"
                placeholder="Ej: Daniel Mendoza"
                value={famNombre}
                onChange={(e) => setFamNombre(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1">Parentesco</label>
              <select
                value={famParentesco}
                onChange={(e) => setFamParentesco(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs focus:outline-none"
              >
                <option value="Hijo/a">Hijo/a</option>
                <option value="Esposa/o">Esposa/o</option>
                <option value="Madre">Madre</option>
                <option value="Padre">Padre</option>
                <option value="Hermano/a">Hermano/a</option>
                <option value="Otro">Otro Directo</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1">Edad</label>
              <input
                type="number"
                min="0"
                value={famEdad}
                onChange={(e) => setFamEdad(Number(e.target.value))}
                className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1">Nivel Académico (Riesgo)</label>
              <select
                value={famAcademico}
                onChange={(e) => setFamAcademico(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs"
              >
                <option value="Sin escolaridad">Sin Escolaridad</option>
                <option value="Primaria">Primaria Incompleta o completa</option>
                <option value="Secundaria">Secundaria / Bachillerato Incompleto</option>
                <option value="Bachillerato">Bachillerato Terminado</option>
                <option value="Técnico">Técnico / Tecnólogo</option>
                <option value="Universitario">Universitario</option>
                <option value="Posgrado">Posgrado</option>
              </select>
            </div>
            <div>
              <button
                type="button"
                onClick={handleAddFamiliar}
                className="w-full bg-slate-800 hover:bg-slate-900 text-white font-medium p-2 text-xs rounded-lg transition-colors flex items-center justify-center gap-1"
              >
                <Plus className="w-4 h-4" /> Agregar Row
              </button>
            </div>

            <div className="md:col-span-2 mt-2">
              <label className="block text-[10px] font-semibold text-slate-500 mb-1">Padecimiento Crónico y Tratamiento del Integrante</label>
              <input
                type="text"
                placeholder="Ej: Diabético insulino-dependiente / Inhalador diario para el asma"
                value={famPadecimiento}
                onChange={(e) => setFamPadecimiento(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
            <div className="md:col-span-2 flex items-center gap-2 mb-1.5 bg-white p-2 border border-slate-200/50 rounded-lg">
              <input
                type="checkbox"
                id="famTieneTratamiento"
                checked={famTieneTratamiento}
                onChange={(e) => {
                  setFamTieneTratamiento(e.target.checked);
                  if (!e.target.checked) setFamTratamientoIndeterminado(false);
                }}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer w-4 h-4"
              />
              <label htmlFor="famTieneTratamiento" className="text-[10px] text-slate-600 font-medium cursor-pointer leading-tight">
                ¿Cuenta con tratamiento/medicinas regulares?
              </label>
            </div>
            <div className="md:col-span-2 flex items-center gap-2 mb-1.5 bg-white p-2 border border-slate-200/50 rounded-lg">
              <input
                type="checkbox"
                id="famTratamientoIndeterminado"
                checked={famTratamientoIndeterminado}
                disabled={!famTieneTratamiento}
                onChange={(e) => setFamTratamientoIndeterminado(e.target.checked)}
                className="rounded border-slate-300 text-amber-600 focus:ring-amber-500 cursor-pointer w-4 h-4 disabled:opacity-40"
              />
              <label 
                htmlFor="famTratamientoIndeterminado" 
                className={`text-[10px] font-medium cursor-pointer leading-tight ${!famTieneTratamiento ? 'text-slate-400' : 'text-slate-600'}`}
              >
                ¿Tratamiento de tiempo indeterminado (crónico/permanente)?
              </label>
            </div>

            {/* Sección de Estudios */}
            <div className="md:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-3 bg-white p-3 rounded-lg border border-slate-200/60 mt-1">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="famCursaEstudios"
                  checked={famCursaEstudios}
                  onChange={(e) => setFamCursaEstudios(e.target.checked)}
                  className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                />
                <label htmlFor="famCursaEstudios" className="text-[10px] text-slate-700 font-bold cursor-pointer">
                  ¿Cursa estudios actualmente?
                </label>
              </div>

              {famCursaEstudios && (
                <div>
                  <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">Tipo de estudios que cursa</label>
                  <input
                    type="text"
                    placeholder="Ej: Primaria (5to grado), Bachillerato (4to año), Técnico Eléctrico..."
                    value={famTipoEstudios}
                    onChange={(e) => setFamTipoEstudios(e.target.value)}
                    className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-lg p-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 font-medium"
                  />
                </div>
              )}
            </div>

            <div className="md:col-span-6 grid grid-cols-1 md:grid-cols-3 gap-3 bg-white p-3 rounded-lg border border-slate-200/60 mt-2">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="famTrabaja"
                  checked={famTrabaja}
                  onChange={(e) => setFamTrabaja(e.target.checked)}
                  className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                />
                <label htmlFor="famTrabaja" className="text-[10px] text-slate-700 font-bold cursor-pointer">
                  ¿Este familiar trabaja actualmente?
                </label>
              </div>

              {famTrabaja && (
                <>
                  <div>
                    <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">Ingreso Mensual ($)</label>
                    <input
                      type="number"
                      min="0"
                      placeholder="Ej: 300"
                      value={famIngresoMensual || ''}
                      onChange={(e) => setFamIngresoMensual(Number(e.target.value))}
                      className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-lg p-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">Tipo de Trabajo / Condiciones</label>
                    <select
                      value={famTipoTrabajo}
                      onChange={(e) => setFamTipoTrabajo(e.target.value)}
                      className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-lg p-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    >
                      <option value="Fijo / Estable">Fijo / Contrato Indefinido</option>
                      <option value="Temporal">Temporal / Término Fijo</option>
                      <option value="Informal">Informal / Sin Contrato</option>
                      <option value="Por horas / Destajo">Por horas / Destajo</option>
                      <option value="Independiente">Independiente / Por su cuenta</option>
                    </select>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Table representing registered relatives */}
          {familiares.length > 0 ? (
            <div className="overflow-x-auto border border-slate-100 rounded-xl">
              <table className="w-full text-left text-xs text-slate-600">
                <thead className="bg-slate-50 text-[10px] text-slate-400 uppercase font-semibold">
                  <tr>
                    <th className="p-3">Nombre</th>
                    <th className="p-3">Parentesco y Edad</th>
                    <th className="p-3">Nivel Académico</th>
                    <th className="p-3">Padecimientos</th>
                    <th className="p-3">Tratamiento</th>
                    <th className="p-3">Trabajo & Ingresos</th>
                    <th className="p-3 text-right">Quitar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {familiares.map(f => (
                    <tr key={f.id} className="hover:bg-slate-50/50">
                      <td className="p-3 font-semibold text-slate-700">{f.nombre}</td>
                      <td className="p-3 text-slate-500">{f.parentesco} &middot; {f.edad} años</td>
                      <td className="p-3">
                        <span className="text-indigo-700 font-medium block">{f.nivelAcademico}</span>
                        {f.cursaEstudios ? (
                          <span className="text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded text-[9px] font-bold mt-1 inline-block border border-emerald-100">
                            🎓 {f.tipoEstudios || "Estudiando actualmente"}
                          </span>
                        ) : (
                          <span className="text-slate-400 text-[9px] block mt-0.5">No cursa estudios</span>
                        )}
                      </td>
                      <td className="p-3 text-slate-500 italic max-w-xs truncate" title={f.padecimientos}>{f.padecimientos}</td>
                      <td className="p-3">
                        {f.tieneTratamiento ? (
                          <div className="flex flex-col gap-0.5 items-start">
                            <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-[10px] font-semibold">Suministrado</span>
                            {f.tratamientoIndeterminado && (
                              <span className="text-amber-800 bg-amber-50 border border-amber-200 px-1 py-0.5 rounded text-[9px] font-bold uppercase">
                                ♾️ Indeterminado
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-rose-700 bg-rose-50 px-2 py-0.5 rounded text-[10px] font-semibold animate-pulse">⚠️ Sin tratamiento</span>
                        )}
                      </td>
                      <td className="p-3">
                        {f.trabaja ? (
                          <div className="text-[10px] leading-tight text-slate-700">
                            <span className="bg-indigo-50 border border-indigo-100 text-indigo-700 px-1 py-0.5 rounded font-bold text-[9px] block w-fit mb-0.5">
                              {f.tipoTrabajo || 'Trabaja'}
                            </span>
                            <span className="font-semibold text-slate-600 block">
                              Ingreso: ${f.ingresoMensual || 0} USD
                            </span>
                          </div>
                        ) : (
                          <span className="text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded text-[10px] border border-slate-100">No labora</span>
                        )}
                      </td>
                      <td className="p-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleRemoveFamiliar(f.id)}
                          className="p-1 hover:bg-rose-50 text-rose-400 hover:text-rose-600 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-6 text-[11px] text-slate-400 border border-dashed rounded-xl">
              Ningún integrante ha sido agregado a la lista del cuadro familiar todavía. Complete el formulario de arriba y dé clic en "Agregar Row".
            </div>
          )}
        </div>
      </div>

      {/* SECCIÓN 5: SALUD MENTAL Y BIENESTAR GENERAL */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-4">
        <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-widest flex items-center gap-2">
          <Heart className="w-4 h-4" />
          V. Antecedentes Psicoterapéuticos y Salud Mental del Trabajador
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">Diagnósticos Psiquiátricos / Psicológicos Personales</label>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {['Ansiedad', 'Depresión', 'Estrés laboral', 'Insomnio crónico', 'Ninguno', 'Otro diagnóstico'].map(sym => {
                const checked = antecedentesPersonales.includes(sym);
                return (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => toggleMentalSymptom(sym)}
                    className={`p-2 rounded-lg border text-left flex items-center gap-1.5 transition-all ${
                      checked ? 'bg-indigo-50 text-indigo-700 border-indigo-200 font-medium' : 'bg-slate-50 text-slate-500 border-slate-200'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${checked ? 'bg-indigo-600' : 'bg-slate-300'}`} />
                    {sym}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Cálculo de Escala de Estrés Percibido (Actual: {nivelEstres}/5)</label>
            <div className="bg-slate-50 p-4 border border-slate-100 rounded-xl space-y-2">
              <input
                type="range"
                min="1"
                max="5"
                step="1"
                value={nivelEstres}
                onChange={(e) => setNivelEstres(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-semibold px-1">
                <span>1 - Nivel Relajado / Óptimo</span>
                <span>3 - Normal</span>
                <span className="text-rose-500">5 - Agobio Extremo (Burnout)</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Detalle de Diagnósticos o Antecedentes del Trabajador</label>
            <textarea
              value={antecedentesDetalle}
              onChange={(e) => setAntecedentesDetalle(e.target.value)}
              placeholder="Ej: Reporta crisis recurrentes de pánico debidas a factores financieros y sobrecarga familiar..."
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors h-20"
            />
          </div>

          <div className="md:col-span-2 border-t border-slate-100 pt-4 grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-2">¿Recibe Tratamiento Farmacológico / Clínico?</label>
              <div className="flex flex-col gap-2">
                <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 font-medium cursor-pointer">
                  <input
                    type="radio"
                    checked={recibeTratamiento}
                    onChange={() => setRecibeTratamiento(true)}
                    className="text-indigo-600 border-slate-300"
                  />
                  Sí, cuenta con control regular
                </label>
                <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 font-medium cursor-pointer">
                  <input
                    type="radio"
                    checked={!recibeTratamiento}
                    onChange={() => {
                      setRecibeTratamiento(false);
                      setTratamientoIndeterminado(false);
                    }}
                    className="text-indigo-600 border-slate-300"
                  />
                  No recibe asistencia regular actualmente
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Detalle de Medicinas / Sesiones en curso</label>
              <input
                type="text"
                value={tratamientoDetalle}
                onChange={(e) => setTratamientoDetalle(e.target.value)}
                placeholder="Ej: Sesión mensual con el departamento de psicología o farmacia ordinaria..."
                className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
              />
            </div>

            <div className="flex items-center gap-2 mb-1 bg-slate-55 p-3 border border-slate-200/55 rounded-xl">
              <input
                type="checkbox"
                id="trabajadorTratamientoIndeterminado"
                checked={tratamientoIndeterminado}
                disabled={!recibeTratamiento}
                onChange={(e) => setTratamientoIndeterminado(e.target.checked)}
                className="rounded border-slate-300 text-amber-600 focus:ring-amber-500 cursor-pointer w-4 h-4 disabled:opacity-40"
              />
              <label 
                htmlFor="trabajadorTratamientoIndeterminado" 
                className={`text-xs font-semibold cursor-pointer leading-tight ${!recibeTratamiento ? 'text-slate-400' : 'text-slate-700'}`}
              >
                ¿Tratamiento de tiempo indeterminado (crónico/permanente)?
              </label>
            </div>
          </div>

          <div className="md:col-span-2 border-t border-slate-100 pt-4">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Historial Psiquiátrico en Entorno Familiar de Origen</label>
            <input
              type="text"
              value={historialFamiliarSM}
              onChange={(e) => setHistorialFamiliarSM(e.target.value)}
              placeholder="Ej: Padre con esquizofrenia o antecedentes severos de depresión clínica sin tratamiento específico..."
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2.5 text-xs font-semibold text-slate-500 hover:text-slate-700 bg-white border border-slate-200 rounded-xl transition-colors"
        >
          Descartar Cambios
        </button>
        <button
          type="submit"
          className="px-8 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all shadow-md"
        >
          Completar y Encriptar Expediente
        </button>
      </div>
    </form>
  );
}
