import React, { useState } from 'react';
import { Search, FileText, Download, Plus, ChevronDown, ChevronUp, Trash2, Heart, User, Home, BookOpen, DollarSign, Activity, AlertTriangle, CheckCircle, Calendar, TrendingUp, Users, Percent, ShieldAlert } from 'lucide-react';
import { Trabajador, Intervencion, Familiar } from '../types';

import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

function getCalculatedSeniority(entryDateString?: string): string {
  if (!entryDateString) return 'No registrada';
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
}

interface ListaTrabajadoresProps {
  trabajadores: Trabajador[];
  onUpdateTrabajador: (t: Trabajador) => void;
  onDeleteTrabajador: (id: string) => void;
  companyName?: string;
  companySlogan?: string;
  companyLogo?: string;
}

export default function ListaTrabajadores({ 
  trabajadores, 
  onUpdateTrabajador, 
  onDeleteTrabajador,
  companyName = 'SocioMetric',
  companySlogan = 'Asistencia Social y Salud',
  companyLogo = ''
}: ListaTrabajadoresProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('');
  const [selectedVulnerability, setSelectedVulnerability] = useState('');
  const [selectedStress, setSelectedStress] = useState('');
  const [selectedDeuda, setSelectedDeuda] = useState('');

  // Selected expanded row ID
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Confirmation modal state for secure deletes
  const [showConfirmDelete, setShowConfirmDelete] = useState<{
    id: string;
    nombre: string;
    type: 'expediente' | 'intervencion';
    intervencionId?: string;
  } | null>(null);

  // Custom notification toast
  const [toast, setToast] = useState<{ text: string; type: 'success' | 'error' | 'info' } | null>(null);

  const triggerToast = (text: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ text, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Form states to log a brand-new social intervention
  const [intFecha, setIntFecha] = useState(new Date().toISOString().split('T')[0]);
  const [intTipo, setIntTipo] = useState('Visita Domiciliaria');
  const [intDescripcion, setIntDescripcion] = useState('');
  const [intProfesional, setIntProfesional] = useState('');
  const [intCompromisos, setIntCompromisos] = useState('');
  const [intProximaAccion, setIntProximaAccion] = useState('');

  // Search/Filter logic
  const filtered = trabajadores.filter(t => {
    const matchesSearch = t.nombre.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          t.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.cargo.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDept = selectedDept === '' || t.departamento === selectedDept;
    
    // Housing vulnerable means: arriendo or risk zones or lacks water service
    const lacksWater = !t.vivienda.serviciosBasicos.includes('Servicio de Agua');
    const isRentedOrRisky = t.vivienda.tipo === 'Alquilada' || 
                            t.vivienda.tipo === 'Zona de riesgo/Asentamiento' || 
                            t.vivienda.tipo === 'Asentamiento Informal o Zona de alto riesgo Geológico';
    const hasHousingVulnerability = lacksWater || isRentedOrRisky;
    const matchesVuln = selectedVulnerability === '' || 
                         (selectedVulnerability === 'Vulnerable' && hasHousingVulnerability) || 
                         (selectedVulnerability === 'Estable' && !hasHousingVulnerability);

    const matchesStress = selectedStress === '' || 
                          (selectedStress === 'Alto' && t.saludMental.nivelEstresPercibido >= 4) ||
                          (selectedStress === 'Bajo' && t.saludMental.nivelEstresPercibido < 4);

    const matchesDebt = selectedDeuda === '' || t.socioeconomia.situacionDeuda === selectedDeuda;

    return matchesSearch && matchesDept && matchesVuln && matchesStress && matchesDebt;
  });

  // Export full catalog to dynamic Excel spreadsheet
  const handleExportGlobalExcel = () => {
    if (trabajadores.length === 0) {
      triggerToast("No hay registros de colaboradores para exportar.", "error");
      return;
    }

    const dataRows = trabajadores.map(t => {
      return {
        'Cédula / ID': t.id,
        'Nombre Completo': t.nombre,
        'Cargo': t.cargo,
        'Departamento / Área': t.departamento,
        'Edad (Años)': t.edad,
        'Lugar de Nacimiento': t.lugarNacimiento || '',
        'Fecha de Nacimiento': t.fechaNacimiento || '',
        'Fecha de Ingreso': t.fechaIngreso || '',
        'Antigüedad en la Empresa': getCalculatedSeniority(t.fechaIngreso),
        'Escolaridad': t.escolaridad || '',
        'Titularidad': t.titularidad || '',
        'Teléfono': t.telefono,
        'Correo Electrónico': t.correo,
        'Ubicación Habitacional': t.vivienda.ubicacionGeografica,
        'Tenencia de Vivienda': t.vivienda.tipo,
        'Materiales': t.vivienda.materiales,
        'Servicios Básicos': t.vivienda.serviciosBasicos.join(', '),
        'Conectividad a Red': t.vivienda.conectividadRed,
        'Medios de Transporte': t.vivienda.mediosTransporte.join(', '),
        'Rango de Ingresos': t.socioeconomia.nivelIngresos,
        'Otros Ingresos': t.socioeconomia.otrosIngresos,
        'Monto de Otros Ingresos': t.socioeconomia.montoOtrosIngresos || 'N/A',
        'Deudas Registradas': t.socioeconomia.situacionDeuda,
        'Gasto Mensual Estimado': t.socioeconomia.egresosAproximados,
        'Dependientes Directos': t.socioeconomia.personasDependientes,
        'Integrantes con quien Vive': t.familia.miembrosConQuienesVive,
        'Estrés Autoevaluado (1-5)': t.saludMental.nivelEstresPercibido,
        'Tratamiento de SM': t.saludMental.recibeTratamiento ? 'Sí' : 'No',
        'Antecedentes SM': t.saludMental.antecedentesPersonales.join(', '),
        'Frecuencia de Intervenciones': t.intervenciones.length
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(dataRows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Condiciones de Trabajadores');
    XLSX.writeFile(workbook, `Expedientes_Socioeconomicos_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  // Export single employee dossier as an elegant corporate PDF
  const handleExportIndividualPDF = (t: Trabajador) => {
    const doc = new jsPDF() as any;

    // Header style
    doc.setFillColor(30, 41, 59); // dark slate panel
    doc.rect(0, 0, 210, 42, 'F');
    
    let textStartX = 14;
    if (companyLogo && companyLogo.startsWith('data:image/')) {
      try {
        doc.addImage(companyLogo, 'PNG', 14, 8, 24, 24);
        textStartX = 44;
      } catch (err) {
        console.error("No se pudo incrustar el logotipo en la ficha PDF", err);
      }
    }

    doc.setTextColor(255, 255, 255);
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(14);
    doc.text(companyName.toUpperCase(), textStartX, 16);
    
    doc.setFontSize(9);
    doc.setFont('Helvetica', 'normal');
    doc.text(`EXPEDIENTE SOCIOFAMILIAR Y PSICOSOCIAL  |  Cédula ID: ${t.id}`, textStartX, 22);
    doc.text(`${companySlogan || 'Asistencia Social y Salud'}  |  Impresión: ${new Date().toLocaleDateString()}`, textStartX, 27);
    doc.text("Protección de Privacidad de Datos de Colaboradores - Confidencial Social", textStartX, 32);

    // Section colors and layout helpers
    let y = 52;

    const printHeaderSection = (title: string, currentY: number) => {
      doc.setFillColor(241, 245, 249);
      doc.rect(14, currentY, 182, 7, 'F');
      doc.setTextColor(30, 41, 59);
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(10);
      doc.text(title, 18, currentY + 5);
      doc.setFont('Helvetica', 'normal');
      return currentY + 12;
    };

    // 1. Datos Personales
    y = printHeaderSection("I. PERFIL BASE DEL TRABAJADOR", y);
    doc.setFontSize(9);
    doc.text(`Nombre Completo: ${t.nombre}`, 16, y);
    doc.text(`Cargo / Puesto: ${t.cargo}`, 16, y + 5);
    doc.text(`Edad: ${t.edad} años`, 16, y + 10);
    doc.text(`Lugar de Nacimiento: ${t.lugarNacimiento || 'No registra'}`, 16, y + 15);
    doc.text(`Fecha de Nacimiento: ${t.fechaNacimiento || 'No registra'}`, 16, y + 20);
    doc.text(`Escolaridad: ${t.escolaridad || 'No registra'}`, 16, y + 25);
    doc.text(`Teléfono: ${t.telefono || 'No registra'}`, 110, y);
    doc.text(`Correo: ${t.correo || 'No registra'}`, 110, y + 5);
    doc.text(`Departamento: ${t.departamento}`, 110, y + 10);
    doc.text(`Fecha de Ingreso: ${t.fechaIngreso || 'No registra'}`, 110, y + 15);
    doc.text(`Antigüedad: ${getCalculatedSeniority(t.fechaIngreso)}`, 110, y + 20);
    doc.text(`Titularidad: ${t.titularidad || 'No registra'}`, 110, y + 25);
    y += 32;

    // 2. Vivienda
    y = printHeaderSection("II. DIAGNÓSTICO SOCIOAMBIENTAL Y HABITACIONAL", y);
    doc.text(`Estado: ${t.vivienda.estado || 'No registra'} | Ciudad: ${t.vivienda.ciudad || 'No registra'}`, 16, y);
    doc.text(`Municipio: ${t.vivienda.municipio || 'No registra'} | Parroquia: ${t.vivienda.parroquia || 'No registra'}`, 110, y);
    
    doc.text(`Dirección Detallada: ${t.vivienda.ubicacionGeografica}`, 16, y + 5);
    doc.text(`Tenencia Vivienda: ${t.vivienda.tipo} | Tipo Inmueble: ${t.vivienda.tipoInmueble || 'Casa'}`, 110, y + 5);
    
    doc.text(`Material Paredes: ${t.vivienda.materialParedes || 'Ladrillo/Bloque'}`, 16, y + 10);
    doc.text(`Material Techo: ${t.vivienda.materialTecho || 'Tejas'}`, 110, y + 10);
    
    doc.text(`Material Piso: ${t.vivienda.materialPiso || 'Cemento'}`, 16, y + 15);
    doc.text(`Aguas Servidas: ${t.vivienda.aguasServidas || 'Acueducto/Alcantarillado'}`, 110, y + 15);
    
    doc.text(`Habitaciones: ${t.vivienda.numeroHabitaciones ?? 2} | Baños: ${t.vivienda.numeroBanos ?? 1}`, 16, y + 20);
    doc.text(`Habitantes: ${t.vivienda.personasHabitan ?? 3} | Mascotas: ${t.vivienda.poseeMascotas || 'No'}`, 110, y + 20);
    
    doc.text(`Frecuencia Agua: ${t.vivienda.frecuenciaAgua || 'Diario'}`, 16, y + 25);
    doc.text(`Patio/Jardín: ${t.vivienda.condicionesPatioJardin || 'No cuenta con'}`, 110, y + 25);
    
    doc.text(`Servicios Básicos: ${t.vivienda.serviciosBasicos.join(', ') || 'Ninguno'}`, 16, y + 30);
    doc.text(`Cisterna: ${t.vivienda.requiereCisterna ? 'SÍ requiere' : 'No'} | Letrina: ${t.vivienda.poseeLetrina ? 'Sí tiene' : 'No'}`, 110, y + 30);
    
    doc.text(`Observaciones de Vivienda: ${t.vivienda.observacionesVivienda || 'Sin particularidades'}`, 16, y + 35);
    
    y += 42;

    // 3. Socioeconomia
    y = printHeaderSection("III. ANÁLISIS ECONÓMICO Y FINANZAS", y);
    doc.text(`Nivel de Ingresos: ${t.socioeconomia.nivelIngresos}`, 16, y);
    doc.text(`Deudas e Hipotecas: ${t.socioeconomia.situacionDeuda}`, 16, y + 5);
    doc.text(`Dependientes Directos: ${t.socioeconomia.personasDependientes} personas`, 110, y);
    const otherIncomeText = (t.socioeconomia.otrosIngresos === 'Sí' || t.socioeconomia.otrosIngresos === 'Si') && t.socioeconomia.montoOtrosIngresos
      ? `Sí (${t.socioeconomia.montoOtrosIngresos})`
      : t.socioeconomia.otrosIngresos;
    doc.text(`Otros Ingresos del Hogar: ${otherIncomeText}`, 110, y + 5);
    doc.text(`Egresos Ordinarios Estimados: ${t.socioeconomia.egresosAproximados}`, 16, y + 10);
    doc.text(`Aportantes de Gastos: ${t.socioeconomia.aportantesGastos || 'No especifica'}`, 110, y + 10);
    doc.text(`Observaciones Socioeconómicas: ${t.socioeconomia.observacionesSocioeconomia || 'Sin particularidades'}`, 16, y + 15);
    y += 23;

    // 4. Familia y Escolaridad Table
    y = printHeaderSection("IV. NÚCLEO FAMILIAR Y REZAGO EDUCATIVO", y);
    doc.text(`Miembros en el hogar con quienes vive: ${t.familia.miembrosConQuienesVive}  (${t.familia.parentescosConQuienesVive.join(', ') || 'No especifica'})`, 16, y);
    y += 4;

    if (t.familia.integrantes && t.familia.integrantes.length > 0) {
      const rows = t.familia.integrantes.map(f => [
        f.nombre,
        f.parentesco,
        `${f.edad} años`,
        f.cursaEstudios ? `${f.nivelAcademico} (Cursa: ${f.tipoEstudios || 'Estudios'})` : `${f.nivelAcademico} (No estudia)`,
        f.padecimientos,
        f.tieneTratamiento ? (f.tratamientoIndeterminado ? 'Sí (T. Indeterminado)' : 'Sí') : 'No',
        f.trabaja ? `${f.tipoTrabajo || 'Fijo'} - $${f.ingresoMensual || 0} USD` : 'No labora'
      ]);
      autoTable(doc, {
        startY: y + 2,
        head: [['Nombre', 'Parentesco', 'Edad', 'Nivel Académico', 'Padecimientos', 'Tratamiento', 'Trabajo/Ingresos']],
        body: rows,
        theme: 'striped',
        styles: { fontSize: 7.5, cellPadding: 1.5 },
        headStyles: { fillColor: [79, 70, 229] }
      });
      y = (doc as any).lastAutoTable.finalY + 10;
    } else {
      doc.text("No tiene familiares registrados en el cuadro integrado.", 16, y + 4);
      y += 10;
    }

    // New Page for Health and Interventions to prevent cutoff
    doc.addPage();
    let yNext = 20;

    // 5. Salud Mental
    yNext = printHeaderSection("V. HISTORIAL PSICOSOCIAL Y ANTECEDENTES DE SALUD MENTAL", yNext);
    doc.setFontSize(9);
    doc.text(`Nivel de Estrés Percibido de Trabajo: ${t.saludMental.nivelEstresPercibido} / 5`, 16, yNext);
    doc.text(`¿Recibe Tratamiento Clínico?: ${t.saludMental.recibeTratamiento ? (t.saludMental.tratamientoIndeterminado ? 'Sí (T. Indeterminado)' : 'Sí') : 'No'}`, 110, yNext);
    doc.text(`Médicas / Terapias Actuales: ${t.saludMental.tratamientoDetalle || 'Ninguna'}`, 16, yNext + 5);
    doc.text(`Antecedentes Familiares Hereditarios: ${t.saludMental.historialFamiliarSM || 'Ninguno'}`, 16, yNext + 10);
    doc.text(`Historial / Diagnósticos Previos: ${t.saludMental.antecedentesPersonales.join(', ')}`, 16, yNext + 15);
    doc.text(`Anotación Detallada de SM: ${t.saludMental.antecedentesDetalle || 'Sin anotaciones adicionales.'}`, 16, yNext + 20);
    yNext += 30;

    // 6. Registro de Intervenciones
    yNext = printHeaderSection("VI. HISTORIAL DE INTERVENCIONES Y SEGUIMIENTOS", yNext);
    if (t.intervenciones && t.intervenciones.length > 0) {
      const rowsInt = t.intervenciones.map(i => [
        i.fecha,
        i.tipo,
        i.descripcion,
        i.profesional,
        i.compromisos,
        i.proximaAccion || 'No registra'
      ]);
      autoTable(doc, {
        startY: yNext + 2,
        head: [['Fecha', 'Tipo Intervención', 'Resumen Hallazgos', 'Profesional a Cargo', 'Compromisos de Familia', 'Próximo Seguimiento']],
        body: rowsInt,
        theme: 'grid',
        styles: { fontSize: 8, cellPadding: 2 },
        headStyles: { fillColor: [14, 116, 144] } // cyan green
      });
    } else {
      doc.text("No existen registros históricos de intervenciones de trabajo social ingresados aún.", 16, yNext + 4);
    }

    doc.save(`Ficha_Socioambiental_${t.id}_${t.nombre.replace(/\s+/g, '_')}.pdf`);
  };

  // Add new Intervention to expandable worker profile
  const handleAddNewIntervention = (t: Trabajador) => {
    if (!intDescripcion || !intProfesional) {
      triggerToast("Por favor ingrese el resumen de la intervención y el nombre del profesional a cargo.", "error");
      return;
    }

    const nueva: Intervencion = {
      id: "INT_" + Date.now(),
      fecha: intFecha,
      tipo: intTipo,
      descripcion: intDescripcion,
      profesional: intProfesional,
      compromisos: intCompromisos || "Ninguno",
      proximaAccion: intProximaAccion || "Verificar en próxima sesión"
    };

    const actualizado: Trabajador = {
      ...t,
      intervenciones: [nueva, ...t.intervenciones]
    };

    onUpdateTrabajador(actualizado);

    // Reset inputs
    setIntDescripcion('');
    setIntCompromisos('');
    setIntProximaAccion('');
    triggerToast("¡Intervención social guardada y encriptada con éxito!");
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-50 pb-5 mb-5">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">Panel de Acceso de Trabajadores Sociales</h2>
          <p className="text-xs text-slate-500">Búsqueda rápida de perfiles, registro de intervenciones y descargas en formatos PDF y Excel</p>
        </div>

        <button
          onClick={handleExportGlobalExcel}
          className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs px-4 py-2.5 rounded-xl transition-all shadow-sm shrink-0"
        >
          <Download className="w-4 h-4" />
          Exportar Base en Excel
        </button>
      </div>

      {/* Inputs de filtros multi-criterio */}
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Buscar por nombre, ID, cargo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 pl-8 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
          >
            <option value="">Área: Todas</option>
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
          <select
            value={selectedVulnerability}
            onChange={(e) => setSelectedVulnerability(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
          >
            <option value="">Habitabilidad: Todas</option>
            <option value="Vulnerable">Alta Vulnerabilidad (Sin agua o Arriendo)</option>
            <option value="Estable">Estable Habitacional</option>
          </select>
        </div>

        <div>
          <select
            value={selectedStress}
            onChange={(e) => setSelectedStress(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
          >
            <option value="">Estrés: Todos</option>
            <option value="Alto">Crítico (Índice Estrés &gt;= 4)</option>
            <option value="Bajo">Manejadle (Estrés &lt; 4)</option>
          </select>
        </div>

        <div>
          <select
            value={selectedDeuda}
            onChange={(e) => setSelectedDeuda(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
          >
            <option value="">Deudas: Todas</option>
            <option value="Ninguna">Ninguna</option>
            <option value="Manejable">Manejable</option>
            <option value="Alta/Preocupante">Preocupante</option>
            <option value="Crítica (sobreendeudado)">Crítica (Sobreendeudado)</option>
          </select>
        </div>
      </div>

      {/* Lista de trabajadores */}
      {filtered.length === 0 ? (
        <div className="text-center py-10 text-slate-400 text-xs text-sans">
          No se encontraron colaboradores que coincidan con los filtros de búsqueda y riesgo fijados.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(t => {
            const isExpanded = expandedId === t.id;
            const hasWater = t.vivienda.serviciosBasicos.includes('Servicio de Agua');
            const hasMentalPrecedents = t.saludMental.antecedentesPersonales.some(item => item !== 'Ninguno');
            
            // Computed family and vulnerability metrics
            const infoFam = t.familia.integrantes || [];
            const numFam = infoFam.length;
            const depEcon = infoFam.filter(f => !f.trabaja).length;
            const tieneEstudios = infoFam.filter(f => f.cursaEstudios).length;
            
            let vulnScore = 0;
            const alertsList: string[] = [];

            if (!hasWater) {
              vulnScore += 25;
              alertsList.push("Falta de agua potable directa");
            }
            if (t.vivienda.poseeLetrina) {
              vulnScore += 15;
              alertsList.push("Saneamiento higiénico precario");
            }
            if (t.vivienda.requiereCisterna) {
              vulnScore += 15;
              alertsList.push("Requiere camión cisterna");
            }
            if (t.socioeconomia.situacionDeuda === 'Crítica (sobreendeudado)') {
              vulnScore += 25;
              alertsList.push("Sobreendeudamiento crítico");
            } else if (t.socioeconomia.situacionDeuda === 'Alta/Preocupante') {
              vulnScore += 12;
              alertsList.push("Carga financiera preocupante");
            }
            if (t.saludMental.nivelEstresPercibido >= 4) {
              vulnScore += 20;
              alertsList.push("Estrés severo percibido");
            } else if (t.saludMental.nivelEstresPercibido === 3) {
              vulnScore += 10;
            }
            const overcrowding = (t.vivienda.personasHabitan || 1) / (t.vivienda.numeroHabitaciones || 1);
            if (overcrowding > 2.5) {
              vulnScore += 15;
              alertsList.push("Hogar en hacinamiento");
            }
            if (infoFam.some(f => f.padecimientos && f.padecimientos !== 'Ninguno' && f.padecimientos !== '')) {
              vulnScore += 10;
              alertsList.push("Padecimiento familiar crónico");
            }

            vulnScore = Math.min(vulnScore, 100);
            let vulnLevel = 'Bajo';
            let vulnBadgeColor = 'text-emerald-700 bg-emerald-50 border-emerald-200';
            let vulnBarColor = 'bg-emerald-500';
            if (vulnScore >= 65) {
              vulnLevel = 'Crítico';
              vulnBadgeColor = 'text-rose-700 bg-rose-50 border-rose-200';
              vulnBarColor = 'bg-rose-500';
            } else if (vulnScore >= 40) {
              vulnLevel = 'Alto';
              vulnBadgeColor = 'text-amber-700 bg-amber-50 border-amber-200';
              vulnBarColor = 'bg-amber-500';
            } else if (vulnScore >= 20) {
              vulnLevel = 'Moderado';
              vulnBadgeColor = 'text-indigo-700 bg-indigo-50 border-indigo-200';
              vulnBarColor = 'bg-indigo-500';
            }

            const depEconPercent = numFam > 0 ? Math.round((depEcon / numFam) * 100) : 0;
            const studyingPercent = numFam > 0 ? Math.round((tieneEstudios / numFam) * 100) : 0;
            
            return (
              <div
                key={t.id}
                className={`border rounded-2xl transition-all ${
                  isExpanded ? 'border-indigo-200 ring-1 ring-indigo-50 shadow-md bg-white' : 'border-slate-100 hover:border-slate-200 bg-slate-50/20'
                }`}
              >
                {/* Header resumido del trabajador clickable */}
                <div
                  onClick={() => setExpandedId(isExpanded ? null : t.id)}
                  className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 cursor-pointer select-none"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm shrink-0">
                      {t.nombre.split(' ').map(n=>n[0]).slice(0,2).join('')}
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800 text-xs sm:text-sm flex items-center gap-2">
                        {t.nombre}
                        <span className="text-[10px] text-slate-400 font-mono">ID: {t.id}</span>
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {t.cargo} &middot; <strong className="text-indigo-600/80 font-medium">{t.departamento}</strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {/* Alertas rápidas */}
                    {!hasWater && (
                      <span className="bg-rose-50 text-rose-700 text-[10px] font-semibold px-2 py-0.5 rounded border border-rose-100">
                        Falta Agua Potable
                      </span>
                    )}
                    {t.socioeconomia.situacionDeuda === 'Crítica (sobreendeudado)' && (
                      <span className="bg-amber-50 text-amber-700 text-[10px] font-semibold px-2 py-0.5 rounded border border-amber-100">
                        Deuda Crítica
                      </span>
                    )}
                    {t.saludMental.nivelEstresPercibido >= 4 && (
                      <span className="bg-red-50 text-red-700 text-[10px] font-semibold px-2 py-0.5 rounded border border-red-100">
                        Estrés {t.saludMental.nivelEstresPercibido}/5
                      </span>
                    )}

                    {/* Quick delete action */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowConfirmDelete({ id: t.id, nombre: t.nombre, type: 'expediente' });
                      }}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-full transition-all ml-1"
                      title="Eliminar Expediente"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    {/* Expand icon */}
                    <div className="text-slate-400 p-1 rounded-full hover:bg-slate-100 ml-1">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>
                </div>

                {/* Contenido expandido completo del expediente */}
                {isExpanded && (
                  <div className="border-t border-slate-100 p-5 sm:p-6 space-y-6 bg-white rounded-b-2xl">
                    
                    {/* Fila de Datos Demográficos e Ingreso */}
                    <div className="bg-slate-50 border border-slate-150 p-4 rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-sans shadow-sm">
                      <div>
                        <span className="text-slate-400 font-semibold block uppercase tracking-wider text-[9px]">Lugar de Nacimiento</span>
                        <strong className="text-slate-700 block font-bold text-[12px] mt-0.5">{t.lugarNacimiento || 'No registrado'}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 font-semibold block uppercase tracking-wider text-[9px]">Fecha de Nacimiento</span>
                        <strong className="text-slate-700 block font-bold text-[12px] mt-0.5">
                          {t.fechaNacimiento 
                            ? new Date(t.fechaNacimiento + 'T00:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) 
                            : 'No registrada'}
                        </strong>
                      </div>
                      <div>
                        <span className="text-slate-400 font-semibold block uppercase tracking-wider text-[9px]">Fecha de Ingreso</span>
                        <strong className="text-slate-700 block font-bold text-[12px] mt-0.5">
                          {t.fechaIngreso 
                            ? new Date(t.fechaIngreso + 'T00:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) 
                            : 'No registrada'}
                        </strong>
                      </div>
                      <div>
                        <span className="text-slate-400 font-semibold block uppercase tracking-wider text-[9px]">Antigüedad en la Empresa</span>
                        <div className="mt-0.5">
                          <span className="bg-emerald-50 text-emerald-800 text-[10px] font-extrabold px-2.5 py-1 rounded-md border border-emerald-200 inline-block">
                            ⏱ {getCalculatedSeniority(t.fechaIngreso)}
                          </span>
                        </div>
                      </div>
                      <div>
                        <span className="text-slate-400 font-semibold block uppercase tracking-wider text-[9px]">Grado de Instrucción / Escolaridad</span>
                        <strong className="text-slate-700 block font-bold text-[12px] mt-0.5">{t.escolaridad || 'No registrado'}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 font-semibold block uppercase tracking-wider text-[9px]">Titularidad / Especialidad</span>
                        <strong className="text-slate-700 block font-bold text-[12px] mt-0.5">{t.titularidad || 'No registrada'}</strong>
                      </div>
                    </div>
                    
                    {/* MÉTRICAS COMPLEMENTARIAS DEL EXPEDIENTE ABIERTO */}
                    <div className="bg-slate-50 border border-slate-200/50 p-4 rounded-2xl space-y-3.5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/60 pb-2.5">
                        <div>
                          <h5 className="font-bold text-slate-800 text-[11px] sm:text-xs tracking-tight uppercase flex items-center gap-1.5 font-sans">
                            <Activity className="w-4 h-4 text-indigo-600 animate-pulse" />
                            Métricas & Diagnóstico del Expediente Activo
                          </h5>
                          <p className="text-[10px] text-slate-400 font-medium">
                            Indicadores calculados dinámicamente según la información cuantitativa declarada en este expediente.
                          </p>
                        </div>
                        <span className={`px-2.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wide rounded border ${vulnBadgeColor}`}>
                          Código Vulnerabilidad: {vulnLevel} ({vulnScore}%)
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                        {/* Métrica 1: Índice de Vulnerabilidad */}
                        <div className="bg-white p-3 rounded-xl border border-slate-150/80 hover:border-slate-250 transition-all shadow-sm space-y-2">
                          <div className="flex justify-between items-center text-slate-400">
                            <span className="text-[9px] font-bold uppercase tracking-wider">Vulnerabilidad Global</span>
                            <ShieldAlert className="w-3.5 h-3.5 text-slate-400" />
                          </div>
                          <div className="flex items-baseline gap-1">
                            <span className="text-xl font-extrabold text-slate-800 tracking-tight">{vulnScore}%</span>
                            <span className="text-[9px] text-slate-400 font-semibold font-mono">score</span>
                          </div>
                          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div className={`${vulnBarColor} h-full transition-all duration-500`} style={{ width: `${vulnScore}%` }}></div>
                          </div>
                          <div className="text-[9.5px] text-slate-500 font-medium truncate" title={alertsList.join(', ')}>
                            {alertsList.length > 0 ? (
                              <span>Factores: <strong className="text-slate-700 font-semibold">{alertsList.slice(0, 2).join(', ')}</strong></span>
                            ) : (
                              <span className="text-emerald-600 font-bold">✓ Óptimo (Sin alertas críticas)</span>
                            )}
                          </div>
                        </div>

                        {/* Métrica 2: Dependencia Económica */}
                        <div className="bg-white p-3 rounded-xl border border-slate-150/80 hover:border-slate-250 transition-all shadow-sm space-y-2">
                          <div className="flex justify-between items-center text-slate-400">
                            <span className="text-[9px] font-bold uppercase tracking-wider">Dependencia Financiera</span>
                            <Users className="w-3.5 h-3.5 text-slate-400" />
                          </div>
                          <div className="flex items-baseline gap-1">
                            <span className="text-xl font-extrabold text-slate-800 tracking-tight">{depEconPercent}%</span>
                            <span className="text-[9px] text-slate-400 font-semibold font-mono">{depEcon}/{numFam || 1} dependen</span>
                          </div>
                          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-indigo-500 h-full transition-all" style={{ width: `${depEconPercent}%` }}></div>
                          </div>
                          <div className="text-[9.5px] text-slate-500 font-medium">
                            {numFam === 0 
                              ? "No registra cargas familiares." 
                              : `De los ${numFam} familiares, ${depEcon} dependen económicamente.`}
                          </div>
                        </div>

                        {/* Métrica 3: Tasa de Escolaridad Activa */}
                        <div className="bg-white p-3 rounded-xl border border-slate-150/80 hover:border-slate-250 transition-all shadow-sm space-y-2">
                          <div className="flex justify-between items-center text-slate-400">
                            <span className="text-[9px] font-bold uppercase tracking-wider">Escolaridad de Miembros</span>
                            <Percent className="w-3.5 h-3.5 text-slate-400" />
                          </div>
                          <div className="flex items-baseline gap-1">
                            <span className="text-xl font-extrabold text-slate-800 tracking-tight">{studyingPercent}%</span>
                            <span className="text-[9px] text-slate-400 font-semibold font-mono">{tieneEstudios}/{numFam || 1} estudian</span>
                          </div>
                          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-emerald-500 h-full transition-all" style={{ width: `${studyingPercent}%` }}></div>
                          </div>
                          <div className="text-[9.5px] text-slate-500 font-medium">
                            {numFam === 0 
                              ? "Sin carga familiar académica." 
                              : `${tieneEstudios} de ${numFam} miembro(s) cursan estudios.`}
                          </div>
                        </div>

                        {/* Métrica 4: Línea de Intervención */}
                        <div className="bg-white p-3 rounded-xl border border-slate-150/80 hover:border-slate-250 transition-all shadow-sm space-y-2">
                          <div className="flex justify-between items-center text-slate-400">
                            <span className="text-[9px] font-bold uppercase tracking-wider">Intervenciones y Visitas</span>
                            <TrendingUp className="w-3.5 h-3.5 text-slate-400" />
                          </div>
                          <div className="flex items-baseline gap-1">
                            <span className="text-xl font-extrabold text-slate-800 tracking-tight">{t.intervenciones?.length || 0}</span>
                            <span className="text-[9px] text-slate-400 font-semibold font-mono">acciones</span>
                          </div>
                          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-cyan-500 h-full transition-all" style={{ width: `${Math.min((t.intervenciones?.length || 0) * 20, 100)}%` }}></div>
                          </div>
                          <div className="text-[9.5px] text-slate-500 font-medium truncate">
                            {t.intervenciones && t.intervenciones.length > 0 ? (
                              <span>Ult: <strong className="text-slate-700 font-bold">{t.intervenciones[t.intervenciones.length - 1].tipo}</strong></span>
                            ) : (
                              "Sin registro de intervención histórica."
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      
                      {/* DOSSIER 1: Vivienda/Entorno */}
                      <div className="border border-slate-100 p-4 rounded-xl space-y-2 text-xs md:col-span-1">
                        <div className="flex items-center gap-2 text-slate-700 font-bold text-xs border-b pb-2 mb-2">
                          <Home className="w-4 h-4 text-emerald-500" />
                          Habitabilidad y Entorno
                        </div>
                        <ul className="space-y-1.5 text-[11px] text-slate-600">
                          {t.vivienda.estado && <li><strong>Estado:</strong> <span className="text-slate-700 font-medium">{t.vivienda.estado}</span></li>}
                          {t.vivienda.ciudad && <li><strong>Ciudad:</strong> <span className="text-slate-700 font-medium">{t.vivienda.ciudad}</span></li>}
                          {t.vivienda.municipio && <li><strong>Municipio:</strong> <span className="text-slate-700 font-medium">{t.vivienda.municipio}</span></li>}
                          {t.vivienda.parroquia && <li><strong>Parroquia:</strong> <span className="text-slate-700 font-medium">{t.vivienda.parroquia}</span></li>}
                          <li><strong>Dirección:</strong> <span className="text-slate-500">{t.vivienda.ubicacionGeografica}</span></li>
                          <li><strong>Tipo Vivienda:</strong> {t.vivienda.tipo}</li>
                          <li><strong>Clase de Inmueble:</strong> <span className="bg-slate-100 text-slate-800 text-[10px] font-medium px-1.5 py-0.5 rounded border border-slate-200">{t.vivienda.tipoInmueble || 'Casa'}</span></li>
                          
                          <li className="bg-slate-50 p-2 rounded border border-slate-100/55 mt-1">
                            <strong className="text-[10px] text-indigo-700 block uppercase tracking-wider mb-1">Materiales Desglosados</strong>
                            <div className="grid grid-cols-1 gap-0.5 text-[10px] text-slate-500">
                              <span>🏡 <strong>Paredes:</strong> {t.vivienda.materialParedes || 'Ladrillo/Bloque'}</span>
                              <span>⛺ <strong>Techos:</strong> {t.vivienda.materialTecho || 'Tejas'}</span>
                              <span>🧱 <strong>Pisos:</strong> {t.vivienda.materialPiso || 'Cemento'}</span>
                            </div>
                          </li>

                          <li className="bg-slate-50 p-2 rounded border border-slate-100/55">
                            <strong className="text-[10px] text-emerald-700 block uppercase tracking-wider mb-1">Distribución Interna</strong>
                            <div className="grid grid-cols-1 gap-0.5 text-[10px] text-slate-500">
                              <span>🛏️ <strong>Habitaciones:</strong> {t.vivienda.numeroHabitaciones ?? 2} </span>
                              <span>🚿 <strong>Nro de Baños:</strong> {t.vivienda.numeroBanos ?? 1}</span>
                              <span>👥 <strong>Personas Habitan:</strong> {t.vivienda.personasHabitan ?? 3} pers.</span>
                              <span>🐶 <strong>Posee Mascotas:</strong> {t.vivienda.poseeMascotas || 'No posee'}</span>
                            </div>
                          </li>

                          <li>
                            <strong>Aguas Servidas:</strong> 
                            <span className="bg-emerald-50 text-emerald-800 text-[10px] font-semibold p-0.5 px-2 rounded-md border border-emerald-100 inline-block mt-0.5">
                              {t.vivienda.aguasServidas || 'Red de alcantarillado'}
                            </span>
                          </li>

                          <li>
                            <strong>Frecuencia de Agua:</strong> 
                            <span className="bg-indigo-50 text-indigo-800 text-[10px] font-medium block mt-0.5 px-1.5 py-0.5 rounded border border-indigo-100/50">
                              💧 {t.vivienda.frecuenciaAgua || 'Diario permanente'}
                            </span>
                          </li>

                          {t.vivienda.condicionesPatioJardin && (
                            <li><strong>Entorno (Patio/Jardín):</strong> <span className="text-slate-500 font-medium block italic mt-0.5 p-1 bg-slate-50 rounded border border-slate-100">"{t.vivienda.condicionesPatioJardin}"</span></li>
                          )}

                          <li className="flex flex-wrap gap-1.5 pt-1">
                            {t.vivienda.requiereCisterna && (
                              <span className="bg-rose-50 text-rose-700 text-[9px] font-extrabold px-1.5 py-0.5 rounded border border-rose-100 animate-pulse">
                                ⚠️ Requiere Cisternas
                              </span>
                            )}
                            {t.vivienda.poseeLetrina && (
                              <span className="bg-amber-50 text-amber-800 text-[9px] font-extrabold px-1.5 py-0.5 rounded border border-amber-100">
                                🚽 Uso de Letrinas / Pozo Ciego
                              </span>
                            )}
                            {!t.vivienda.poseeLetrina && (
                              <span className="bg-slate-105 text-slate-500 text-[9px] font-semibold px-1.5 py-0.5 rounded border border-slate-200">
                                Sin Letrinas
                              </span>
                            )}
                          </li>

                          <li className="pt-1"><strong>Estatus de Red:</strong> {t.vivienda.conectividadRed}</li>
                          <li className="pt-1">
                            <strong>Transporte al Trabajo:</strong>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {t.vivienda.mediosTransporte && t.vivienda.mediosTransporte.length > 0 ? (
                                t.vivienda.mediosTransporte.map(mt => (
                                  <span key={mt} className="bg-emerald-55 text-emerald-700 p-0.5 px-1.5 rounded text-[9px] font-bold border border-emerald-100">{mt}</span>
                                ))
                              ) : (
                                <span className="text-slate-400 italic">No especificado</span>
                              )}
                            </div>
                          </li>
                          <li>
                            <strong>Servicios de Red:</strong> 
                            <div className="flex flex-wrap gap-1 mt-1">
                              {t.vivienda.serviciosBasicos.map(s => (
                                <span key={s} className="bg-slate-100 text-slate-700 p-0.5 px-1.5 rounded text-[9px] font-semibold">{s}</span>
                              ))}
                            </div>
                          </li>

                          {t.vivienda.observacionesVivienda && (
                            <li className="bg-amber-50/70 p-2 rounded border border-amber-100/60 mt-2">
                              <strong className="text-[9px] text-amber-800 block uppercase tracking-wider mb-0.5">Observaciones de Vivienda</strong>
                              <p className="text-[10px] text-slate-600 leading-normal font-sans italic">"{t.vivienda.observacionesVivienda}"</p>
                            </li>
                          )}
                        </ul>
                      </div>

                      {/* DOSSIER 2: Ingresos/Finanzas */}
                      <div className="border border-slate-100 p-4 rounded-xl space-y-2">
                        <div className="flex items-center gap-2 text-slate-700 font-bold text-xs border-b pb-2 mb-2">
                          <DollarSign className="w-4 h-4 text-indigo-500" />
                          Ingresos y Finanzas
                        </div>
                        <ul className="space-y-1.5 text-[11px] text-slate-600">
                          <li><strong>Ingresos:</strong> {t.socioeconomia.nivelIngresos}</li>
                          <li>
                            <strong>Otros Ingresos:</strong> {t.socioeconomia.otrosIngresos}
                            {(t.socioeconomia.otrosIngresos === 'Sí' || t.socioeconomia.otrosIngresos === 'Si') && t.socioeconomia.montoOtrosIngresos && (
                              <span className="block text-[10px] text-slate-500 mt-1 pl-2 border-l border-indigo-200">
                                Monto/Detalle: {t.socioeconomia.montoOtrosIngresos}
                              </span>
                            )}
                          </li>
                          <li><strong>Gastos Estimados:</strong> {t.socioeconomia.egresosAproximados}</li>
                          {t.socioeconomia.aportantesGastos && (
                            <li><strong>Aportantes de Gastos:</strong> <span className="text-slate-500">{t.socioeconomia.aportantesGastos}</span></li>
                          )}
                          <li><strong>Dependientes:</strong> {t.socioeconomia.personasDependientes} personas</li>
                          <li>
                            <strong>Deudas:</strong> 
                            <span className={`block font-semibold mt-0.5 ${t.socioeconomia.situacionDeuda.includes('Crítica') ? 'text-rose-600' : 'text-slate-700'}`}>
                              {t.socioeconomia.situacionDeuda}
                            </span>
                          </li>
                          {t.socioeconomia.observacionesSocioeconomia && (
                            <li className="bg-indigo-50/60 p-2 rounded border border-indigo-100/50 mt-2">
                              <strong className="text-[9px] text-indigo-800 block uppercase tracking-wider mb-0.5">Observaciones Socioeconómicas</strong>
                              <p className="text-[10px] text-slate-600 leading-normal italic">"{t.socioeconomia.observacionesSocioeconomia}"</p>
                            </li>
                          )}
                        </ul>
                      </div>

                      {/* DOSSIER 3: Cuadro Familiar */}
                      <div className="border border-slate-100 p-4 rounded-xl space-y-2">
                        <div className="flex items-center gap-2 text-slate-700 font-bold text-xs border-b pb-2 mb-2">
                          <BookOpen className="w-4 h-4 text-amber-500" />
                          Núcleo Familiar ({t.familia.integrantes?.length || 0})
                        </div>
                        <p className="text-[10px] text-slate-400 mb-1 leading-relaxed">
                          Con quienes convive: {t.familia.miembrosConQuienesVive} pers. ({t.familia.parentescosConQuienesVive.join(', ') || 'No especifica'})
                        </p>
                        {t.familia.integrantes && t.familia.integrantes.length > 0 ? (
                          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                            {t.familia.integrantes.map(f => (
                              <div key={f.id} className="bg-slate-50 p-2 rounded text-[10px] border border-slate-100 space-y-1">
                                <div className="font-semibold text-slate-700">{f.nombre} ({f.parentesco}) &middot; {f.edad} a.</div>
                                <div className="text-indigo-600 font-sans font-semibold flex flex-wrap items-center gap-1.5">
                                  <span>Escolaridad: {f.nivelAcademico}</span>
                                  {f.cursaEstudios ? (
                                    <span className="text-emerald-700 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded text-[8.5px] font-bold">
                                      🎓 Cursa: {f.tipoEstudios || "Estudios"}
                                    </span>
                                  ) : (
                                    <span className="text-slate-400 font-medium text-[8.5px] bg-slate-100 px-1 py-0.5 rounded">✖ No estudia</span>
                                  )}
                                </div>
                                {(f.tieneTratamiento || (f.padecimientos && f.padecimientos !== 'Ninguno')) && (
                                  <div className="text-rose-600 italic text-[9px] leading-tight flex flex-wrap items-center gap-1">
                                    <span>🤒 {f.padecimientos || 'Sin diagnóstico crónico'} &middot; </span>
                                    {f.tieneTratamiento ? (
                                      <span className="text-emerald-600 font-bold bg-emerald-50 px-1 rounded whitespace-nowrap">Con tratamiento</span>
                                    ) : (
                                      <span className="text-red-600 font-bold bg-red-50 px-1 rounded whitespace-nowrap">⚠️ Sin tratamiento</span>
                                    )}
                                    {f.tieneTratamiento && f.tratamientoIndeterminado && (
                                      <span className="bg-amber-100 text-amber-800 font-extrabold text-[8px] px-1 rounded uppercase tracking-tight whitespace-nowrap">
                                        ♾️ Indeterminado
                                      </span>
                                    )}
                                  </div>
                                )}
                                {f.trabaja ? (
                                  <div className="bg-indigo-50/70 text-indigo-800 rounded p-1 text-[9px] border border-indigo-100/40">
                                    💼 <strong>Trabaja:</strong> {f.tipoTrabajo || 'Fijo'} &middot; <strong className="text-indigo-900">${f.ingresoMensual || 0} USD/mes</strong>
                                  </div>
                                ) : (
                                  <div className="text-slate-400 text-[9px] italic">✖️ No labora actualmente</div>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-[10px] text-slate-400 italic">No registra familiares en el cruce socioeducativo.</p>
                        )}
                      </div>

                      {/* DOSSIER 4: Salud mental */}
                      <div className="border border-slate-100 p-4 rounded-xl space-y-2">
                        <div className="flex items-center gap-2 text-slate-700 font-bold text-xs border-b pb-2 mb-2">
                          <Heart className="w-4 h-4 text-rose-500" />
                          Salud Psicosocial
                        </div>
                        <ul className="space-y-1.5 text-[11px] text-slate-600">
                          <li><strong>Estrés Percebido:</strong> <span className="font-semibold text-rose-600">{t.saludMental.nivelEstresPercibido} de 5</span></li>
                          <li>
                            <strong>Bajo Tratamiento:</strong> {t.saludMental.recibeTratamiento ? 'Sí (Clínico regular)' : 'No'}
                            {t.saludMental.recibeTratamiento && t.saludMental.tratamientoIndeterminado && (
                              <span className="ml-1.5 bg-amber-100 text-amber-800 font-extrabold text-[9px] px-1.5 py-0.5 rounded uppercase tracking-tight whitespace-nowrap">
                                ♾️ Indeterminado / Crónico
                              </span>
                            )}
                          </li>
                          {t.saludMental.tratamientoDetalle && (
                            <li className="text-[10px] text-slate-400 italic">"{t.saludMental.tratamientoDetalle}"</li>
                          )}
                          <li>
                            <strong>Antecedentes SM:</strong>
                            <div className="text-slate-500 text-[10px] mt-0.5">{t.saludMental.antecedentesPersonales.join(', ')}</div>
                          </li>
                          <li>
                            <strong>Heredofamilar SM:</strong>
                            <div className="text-slate-400 text-[10px] mt-0.5 italic">{t.saludMental.historialFamiliarSM || 'Sin antecedentes'}</div>
                          </li>
                        </ul>
                      </div>

                    </div>

                    {/* ACCIONES DE EXPORTACIÓN Y EDICIÓN */}
                    <div className="flex flex-wrap justify-between items-center gap-3 bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                      <div className="flex gap-2.5">
                        <button
                          onClick={() => handleExportIndividualPDF(t)}
                          className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white p-2 px-3.5 rounded-lg text-xs font-semibold shadow-sm transition-colors"
                        >
                          <FileText className="w-4 h-4" />
                          Descargar Ficha PDF
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setShowConfirmDelete({ id: t.id, nombre: t.nombre, type: 'expediente' });
                          }}
                          className="text-xs font-semibold text-rose-500 hover:text-white border border-rose-200 hover:bg-rose-600 px-3 py-1.5 rounded-lg transition-all"
                        >
                          Eliminar Expediente
                        </button>
                      </div>
                    </div>

                    {/* SECCIÓN INTERVENCIONES SOCIALES INTEGRADA Y LOGGING */}
                    <div className="border-t border-slate-100 pt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                      
                      {/* LOG NUEVA SESIÓN/VISITA */}
                      <div className="md:col-span-1 bg-slate-50 p-5 rounded-xl border border-slate-100 space-y-4">
                        <h4 className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
                          <Activity className="w-4 h-4 text-cyan-600" />
                          Registrar Nueva Intervención Social
                        </h4>

                        <div className="space-y-3">
                          <div>
                            <label className="block text-[10px] text-slate-500 font-semibold mb-1">Fecha</label>
                            <input
                              type="date"
                              value={intFecha}
                              onChange={(e) => setIntFecha(e.target.value)}
                              className="w-full bg-white border border-slate-200 rounded p-1 text-xs"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] text-slate-500 font-semibold mb-1 col-span-2">Tipo de Acción</label>
                            <select
                              value={intTipo}
                              onChange={(e) => setIntTipo(e.target.value)}
                              className="w-full bg-white border border-slate-200 rounded p-1 text-xs"
                            >
                              <option value="Visita Domiciliaria">Visita Domiciliaria</option>
                              <option value="Apoyo Económico">Apoyo Económico</option>
                              <option value="Sesión Psicológica">Sesión Psicológica</option>
                              <option value="Orientación Legal">Orientación Legal</option>
                              <option value="Seguimiento">Llamada / Seguimiento</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-[10px] text-slate-500 font-semibold mb-1">Trabajador Social / Profesional *</label>
                            <input
                              type="text"
                              value={intProfesional}
                              onChange={(e) => setIntProfesional(e.target.value)}
                              placeholder="Ej: Lic. Clara Salazar"
                              className="w-full bg-white border border-slate-200 rounded p-1 text-xs"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] text-slate-500 font-semibold mb-1">Resumen de Hallazgos y Visita *</label>
                            <textarea
                              value={intDescripcion}
                              onChange={(e) => setIntDescripcion(e.target.value)}
                              placeholder="Ej: Se constataron los padecimientos del menor sin su debida cobertura médica..."
                              className="w-full bg-white border border-slate-200 rounded p-1 text-xs h-16"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] text-slate-500 font-semibold mb-1">Compromisos de la Familia</label>
                            <input
                              type="text"
                              value={intCompromisos}
                              onChange={(e) => setIntCompromisos(e.target.value)}
                              placeholder="¿A qué se compromete la familia?"
                              className="w-full bg-white border border-slate-200 rounded p-1 text-xs"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] text-slate-500 font-semibold mb-1">Próxima Acción Proyectada</label>
                            <input
                              type="text"
                              value={intProximaAccion}
                              onChange={(e) => setIntProximaAccion(e.target.value)}
                              placeholder="Ej: Confirmar envío de inhaladores"
                              className="w-full bg-white border border-slate-200 rounded p-1 text-xs"
                            />
                          </div>

                          <button
                            type="button"
                            onClick={() => handleAddNewIntervention(t)}
                            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs p-2 rounded transition-colors"
                          >
                            Agregar y Encriptar Intervención
                          </button>
                        </div>
                      </div>

                      {/* HISTORIAL CRONOLÓGICO */}
                      <div className="md:col-span-2 space-y-3">
                        <h4 className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-emerald-600" />
                          Historial Cronológico de Intervenciones ({t.intervenciones?.length || 0})
                        </h4>

                        {t.intervenciones && t.intervenciones.length > 0 ? (
                          <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
                            {t.intervenciones.map(i => (
                              <div key={i.id} className="border border-slate-100 rounded-xl p-4 bg-slate-50/20 text-xs space-y-2">
                                <div className="flex justify-between items-start">
                                  <span className="font-mono text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded text-[10px] font-semibold">
                                    {i.tipo}
                                  </span>
                                  <div className="flex items-center gap-2">
                                    <span className="text-[10px] text-slate-400 font-semibold font-mono">{i.fecha}</span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setShowConfirmDelete({ 
                                          id: t.id, 
                                          nombre: t.nombre, 
                                          type: 'intervencion', 
                                          intervencionId: i.id 
                                        });
                                      }}
                                      className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
                                      title="Eliminar esta intervención"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                                <p className="text-slate-600 leading-relaxed font-sans">{i.descripcion}</p>
                                <div className="text-[10px] text-slate-400">
                                  <strong>Responsable:</strong> {i.profesional}
                                </div>
                                {i.compromisos && (
                                  <div className="bg-emerald-50/50 p-1.5 px-2 text-emerald-800 rounded border border-emerald-100/30 text-[10px]">
                                    <strong>Compromisos:</strong> {i.compromisos}
                                  </div>
                                )}
                                {i.proximaAccion && (
                                  <div className="bg-amber-50/50 p-1.5 px-2 text-amber-800 rounded border border-amber-100/30 text-[10px]">
                                    <strong>Siguiente Paso:</strong> {i.proximaAccion}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-12 text-slate-400 italic text-[11px] border border-dashed rounded-xl">
                            No se han asentado intervenciones clínicas ni visitas de campo para este trabajador. Use el módulo izquierdo para registrar novedades.
                          </div>
                        )}
                      </div>

                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Dynamic Toast System */}
      {toast && (
        <div className="fixed bottom-4 right-4 z-50 flex items-center gap-3 bg-slate-900 border border-slate-800 text-white rounded-xl shadow-2xl p-4 pr-5 max-w-sm animate-fade-in font-sans">
          <div className={`p-1.5 rounded-lg ${
            toast.type === 'success' ? 'bg-emerald-500/20 text-emerald-400' :
            toast.type === 'error' ? 'bg-rose-500/20 text-rose-400' :
            'bg-indigo-500/20 text-indigo-400'
          }`}>
            {toast.type === 'success' && <CheckCircle className="w-5 h-5" />}
            {toast.type === 'error' && <AlertTriangle className="w-5 h-5" />}
            {toast.type === 'info' && <Activity className="w-5 h-5" />}
          </div>
          <div className="flex-1 min-w-0">
            <h5 className="text-[11px] font-bold tracking-wide uppercase text-slate-400">
              {toast.type === 'success' ? 'Éxito' : toast.type === 'error' ? 'Atención' : 'Notificación'}
            </h5>
            <p className="text-xs text-slate-200 mt-0.5 leading-snug">{toast.text}</p>
          </div>
        </div>
      )}

      {/* Corporate Confirmation Dialog Overlay */}
      {showConfirmDelete && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full shadow-2xl border border-slate-100 p-6 space-y-4 animate-scale-up font-sans">
            <div className="flex items-center gap-3.5">
              <div className="p-3 bg-rose-50 rounded-xl text-rose-600">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-tight">
                  {showConfirmDelete.type === 'expediente' ? '¿Eliminar Expediente Social?' : '¿Eliminar Intervención?'}
                </h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mt-0.5 font-mono">Acción Irreversible</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              {showConfirmDelete.type === 'expediente' ? (
                <>
                  Está a punto de borrar de forma permanente y definitiva la ficha sociofamiliar completa de <strong>{showConfirmDelete.nombre}</strong> (ID: {showConfirmDelete.id}). Esta acción destruirá cualquier dato registrado históricamente en el almacenamiento encriptado del navegador.
                </>
              ) : (
                <>
                  ¿Está seguro de que desea eliminar permanentemente este registro de intervención particular del expediente de <strong>{showConfirmDelete.nombre}</strong>?
                </>
              )}
            </p>

            <div className="flex gap-2.5 pt-1.5">
              <button
                type="button"
                onClick={() => setShowConfirmDelete(null)}
                className="flex-1 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 text-slate-700 text-xs font-bold py-2.5 rounded-xl transition-all"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  if (showConfirmDelete.type === 'expediente') {
                    onDeleteTrabajador(showConfirmDelete.id);
                    triggerToast(`Expediente de ${showConfirmDelete.nombre} eliminado permanentemente.`, 'success');
                  } else if (showConfirmDelete.type === 'intervencion' && showConfirmDelete.intervencionId) {
                    const targetWorker = trabajadores.find(t => t.id === showConfirmDelete.id);
                    if (targetWorker) {
                      const filtradas = targetWorker.intervenciones.filter(item => item.id !== showConfirmDelete.intervencionId);
                      const actualizado: Trabajador = {
                        ...targetWorker,
                        intervenciones: filtradas
                      };
                      onUpdateTrabajador(actualizado);
                      triggerToast("Registro de intervención eliminado con éxito del expediente.");
                    }
                  }
                  setShowConfirmDelete(null);
                }}
                className="flex-1 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold py-2.5 rounded-xl transition-all shadow-sm shadow-rose-100"
              >
                Confirmar Borrado
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
