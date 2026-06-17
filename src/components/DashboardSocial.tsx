import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend } from 'recharts';
import { Trabajador } from '../types';
import { AlertCircle, UserCheck, ShieldCheck, HeartPulse, Sparkles, HelpCircle } from 'lucide-react';

interface DashboardSocialProps {
  trabajadores: Trabajador[];
}

export default function DashboardSocial({ trabajadores }: DashboardSocialProps) {
  // 1. Process housing risk metrics
  let conServiciosTodos = 0;
  let conAgua = 0;
  let conInternetLimitadoOSin = 0;
  let conViviendaPrecariaOAlquilada = 0;

  // 2. Process financial / debt level
  const deudasMap: { [key: string]: number } = {
    'Ninguna': 0,
    'Manejable': 0,
    'Alta/Preocupante': 0,
    'Crítica (sobreendeudado)': 0
  };

  // 3. Process mental health symptoms count
  const mentalHealthCount: { [key: string]: number } = {};

  // 4. Academic level of family count
  const academicMap: { [key: string]: number } = {};

  // 5. General counts
  let totalPersonasDependientes = 0;
  let totalEstres = 0;
  let totalFamiliaresEnfermos = 0;
  let requiereCisternaCount = 0;
  let poseeLetrinaCount = 0;
  let alcantarilladoCount = 0;

  trabajadores.forEach(t => {
    totalPersonasDependientes += t.socioeconomia.personasDependientes || 0;
    totalEstres += t.saludMental.nivelEstresPercibido || 0;

    // Services
    if (t.vivienda.serviciosBasicos.includes('Servicio de Agua')) conAgua++;
    if (t.vivienda.serviciosBasicos.length >= 4) conServiciosTodos++;
    if (t.vivienda.conectividadRed === 'Sin conectividad' || t.vivienda.conectividadRed === 'Limitada (móvil)') {
      conInternetLimitadoOSin++;
    }
    if (t.vivienda.tipo === 'Alquilada' || 
        t.vivienda.tipo === 'Zona de riesgo/Asentamiento' || 
        t.vivienda.tipo === 'Asentamiento Informal o Zona de alto riesgo Geológico') {
      conViviendaPrecariaOAlquilada++;
    }

    if (t.vivienda.requiereCisterna) requiereCisternaCount++;
    if (t.vivienda.poseeLetrina) poseeLetrinaCount++;
    if (t.vivienda.aguasServidas === 'Red de alcantarillado' || !t.vivienda.aguasServidas) alcantarilladoCount++;

    // Debt
    const status = t.socioeconomia.situacionDeuda || 'Ninguna';
    if (deudasMap[status] !== undefined) {
      deudasMap[status]++;
    } else {
      deudasMap[status] = 1;
    }

    // Mental health conditions of workers
    t.saludMental.antecedentesPersonales.forEach(antecedente => {
      if (antecedente !== 'Ninguno') {
        mentalHealthCount[antecedente] = (mentalHealthCount[antecedente] || 0) + 1;
      }
    });

    // Family details (illnesses and academic levels)
    t.familia.integrantes.forEach(f => {
      if (f.nivelAcademico) {
        academicMap[f.nivelAcademico] = (academicMap[f.nivelAcademico] || 0) + 1;
      }
      if (f.padecimientos && f.padecimientos !== 'Ninguno') {
        totalFamiliaresEnfermos++;
      }
    });
  });

  const promEstres = trabajadores.length > 0 ? (totalEstres / trabajadores.length).toFixed(1) : "0";

  // Recharts Data Prep
  const debtChartData = Object.entries(deudasMap).map(([name, value]) => ({
    name,
    Cantidad: value
  }));

  const mentalChartData = Object.entries(mentalHealthCount).map(([name, Cantidad]) => ({
    name,
    Cantidad
  }));

  const academicChartData = Object.entries(academicMap).map(([name, Cantidad]) => ({
    name,
    Cantidad
  }));

  const housingChartData = [
    { name: 'Red Alcantarillado', Cantidad: alcantarilladoCount },
    { name: 'Usa Letrina/Pozo Ciego', Cantidad: poseeLetrinaCount },
    { name: 'Suministro de Agua Estable', Cantidad: conAgua },
    { name: 'Requiere Cisternas', Cantidad: requiereCisternaCount },
    { name: 'Internet Débil/Sin', Cantidad: conInternetLimitadoOSin },
    { name: 'Hogar Arrendado / Riesgoso', Cantidad: conViviendaPrecariaOAlquilada }
  ];

  // Visual Palette
  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="space-y-6">
      {/* Cards de Métricas Rápidas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Trabajadores Encuestados</p>
            <h3 className="text-2xl font-black text-slate-800 mt-1">{trabajadores.length}</h3>
            <p className="text-[10px] text-slate-400 mt-0.5">Fuerza de trabajo activa</p>
          </div>
          <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
            <UserCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Dependientes Familiares</p>
            <h3 className="text-2xl font-black text-slate-800 mt-1">{totalPersonasDependientes}</h3>
            <p className="text-[10px] text-slate-400 mt-0.5">Sujetos de apoyo educativo</p>
          </div>
          <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600">
            <ShieldCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Nivel de Estrés Promedio</p>
            <h3 className="text-2xl font-black text-rose-600 mt-1">{promEstres} <span className="text-xs text-slate-400 font-normal">/ 5</span></h3>
            <p className="text-[10px] text-slate-400 mt-0.5">Índice autoevaluado</p>
          </div>
          <div className="p-3 bg-rose-50 rounded-xl text-rose-600">
            <HeartPulse className="w-6 h-6 animate-pulse" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Cuadros Médicos Familiares</p>
            <h3 className="text-2xl font-black text-amber-600 mt-1">{totalFamiliaresEnfermos}</h3>
            <p className="text-[10px] text-slate-400 mt-0.5">Bajo tratamiento o riesgo crónico</p>
          </div>
          <div className="p-3 bg-amber-50 rounded-xl text-amber-600">
            <AlertCircle className="w-6 h-6 animate-pulse" />
          </div>
        </div>
      </div>

      {trabajadores.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-100 text-slate-400 text-xs">
          Ingrese trabajadores en el sistema para renderizar las métricas socioambientales enriquecidas.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Chart 1: Situación de Deuda y Economía */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-1">Carga Financiera y Nivel de Deuda</h3>
              <p className="text-[10px] text-slate-400 mb-4">Relación de criticismo financiero autoinformado por los colaboradores</p>
            </div>
            <div className="h-64 font-mono text-[10px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={debtChartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" allowDecimals={false} />
                  <Tooltip wrapperStyle={{ outline: 'none' }} />
                  <Bar dataKey="Cantidad" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={40}>
                    {debtChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Servicios básicos y Entorno habitacional */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-1 font-sans">Vulnerabilidades de Vivienda e Infraestructura</h3>
              <p className="text-[10px] text-slate-400 mb-4">Servicios clave, tenencia precaria y limitantes socioambientales</p>
            </div>
            <div className="h-64 font-mono text-[10px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={housingChartData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                  <XAxis type="number" stroke="#94a3b8" allowDecimals={false} />
                  <YAxis dataKey="name" type="category" stroke="#94a3b8" width={120} />
                  <Tooltip wrapperStyle={{ outline: 'none' }} />
                  <Bar dataKey="Cantidad" fill="#10b981" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 3: Distribución Académica del Entorno Familiar */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-1">Niveles de Escolaridad en el Núcleo Familiar</h3>
              <p className="text-[10px] text-slate-400 mb-4">Herramienta para identificar brechas de deserción escolar e infantil</p>
            </div>
            <div className="h-64 text-[10px] font-mono">
              {academicChartData.length === 0 ? (
                <div className="h-full flex items-center justify-center text-slate-400 italic">No hay integrantes familiares registrados</div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={academicChartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" allowDecimals={false} />
                    <Tooltip wrapperStyle={{ outline: 'none' }} />
                    <Bar dataKey="Cantidad" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={35} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Chart 4: Salud mental distribución */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-1">Estatus de Diagnósticos de Salud Mental</h3>
              <p className="text-[10px] text-slate-400 mb-4">Sintomatologías activas informadas de manera voluntaria y estructurada</p>
            </div>
            <div className="h-64 text-[10px] font-mono">
              {mentalChartData.length === 0 ? (
                <div className="h-full flex items-center justify-center text-slate-400 italic">No hay diagnósticos psicosociales reportados</div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={mentalChartData}
                      cx="50%"
                      cy="45%"
                      innerRadius={45}
                      outerRadius={75}
                      paddingAngle={5}
                      dataKey="Cantidad"
                    >
                      {mentalChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip wrapperStyle={{ outline: 'none' }} />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
