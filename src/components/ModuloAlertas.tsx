import React, { useState } from 'react';
import { Calendar, Bell, Plus, Trash2, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { CitaAlerta, Trabajador } from '../types';

interface ModuloAlertasProps {
  citas: CitaAlerta[];
  trabajadores: Trabajador[];
  onAddCita: (cita: Omit<CitaAlerta, 'id' | 'notificado'>) => void;
  onCompletarCita: (id: string) => void;
  onBorrarCita: (id: string) => void;
}

export default function ModuloAlertas({
  citas,
  trabajadores,
  onAddCita,
  onCompletarCita,
  onBorrarCita
}: ModuloAlertasProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [trabajadorId, setTrabajadorId] = useState('');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const [motivo, setMotivo] = useState('');
  const [prioridad, setPrioridad] = useState<'Baja' | 'Media' | 'Alta'>('Media');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trabajadorId || !fecha || !hora || !motivo) {
      alert("Por favor complete todos los campos de la cita.");
      return;
    }

    const t = trabajadores.find(item => item.id === trabajadorId);
    if (!t) return;

    onAddCita({
      trabajadorId,
      trabajadorNombre: t.nombre,
      fecha,
      hora,
      motivo,
      prioridad,
      completada: false
    });

    // Reset
    setTrabajadorId('');
    setFecha('');
    setHora('');
    setMotivo('');
    setPrioridad('Media');
    setShowAddForm(false);
  };

  // Check which appointments are today or overdue
  const todayStr = new Date().toISOString().split('T')[0];
  const urgentes = citas.filter(c => !c.completada && (c.fecha <= todayStr || c.prioridad === 'Alta'));

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-50 pb-5 mb-5">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-violet-50 rounded-xl text-violet-600">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-800">Recordatorios de Citas y Alertas</h2>
            <p className="text-xs text-slate-500">Gestión de citas socioambientales y seguimiento de casos de riesgo</p>
          </div>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs px-4 py-2.5 rounded-xl transition-all shadow-sm"
        >
          <Plus className="w-4 h-4" />
          {showAddForm ? 'Cerrar Registro' : 'Nueva Cita'}
        </button>
      </div>

      {/* Immediate Notification Banner */}
      {urgentes.length > 0 && (
        <div className="mb-6 p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-start gap-3">
          <div className="p-1 bg-rose-100 text-rose-700 rounded-lg shrink-0">
            <Bell className="w-4 h-4 animate-bounce" />
          </div>
          <div className="flex-1">
            <h4 className="text-xs font-semibold text-rose-800">Alertas de Atención Crítica ({urgentes.length})</h4>
            <p className="text-[11px] text-rose-600 leading-relaxed mt-0.5">
              Hay visitas de control domiciliario o consultas de bienestar urgentes para el día de hoy o atrasadas. Por favor, prioriza este contacto.
            </p>
          </div>
        </div>
      )}

      {/* Formulario de registro rápido de citas */}
      {showAddForm && (
        <form onSubmit={handleSubmit} className="bg-slate-50 rounded-xl p-5 border border-slate-100 mb-6 space-y-4">
          <h3 className="font-semibold text-slate-700 text-sm">Registrar Nuevo Recordatorio de Cita hoy</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">Trabajador Asociado</label>
              <select
                value={trabajadorId}
                onChange={(e) => setTrabajadorId(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                required
              >
                <option value="">-- Seleccionar Trabajador --</option>
                {trabajadores.map(trab => (
                  <option key={trab.id} value={trab.id}>{trab.nombre} ({trab.cargo})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">Fecha</label>
              <input
                type="date"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">Hora</label>
              <input
                type="time"
                value={hora}
                onChange={(e) => setHora(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">Prioridad (Nivel de Urgencia)</label>
              <select
                value={prioridad}
                onChange={(e) => setPrioridad(e.target.value as any)}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="Baja">Baja (General / RUTINA)</option>
                <option value="Media">Media (Acompañamiento)</option>
                <option value="Alta">Alta (CRÍTICO / RIESGO)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Motivo y Detalles de la Cita</label>
            <input
              type="text"
              value={motivo}
              onChange={(e) => setMotivo(e.target.value)}
              placeholder="Ej: Entregar medicamentos del tratamiento familiar o evaluar estado saneamiento de vivienda"
              className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              required
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-3.5 py-1.5 text-xs text-slate-500 hover:text-slate-700 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
            >
              Programar Alerta
            </button>
          </div>
        </form>
      )}

      {/* Lista de citas */}
      {citas.length === 0 ? (
        <div className="text-center py-8 text-slate-400 text-xs">
          No hay recordatorios de citas de asistencia social programados.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 text-[10px] uppercase font-semibold">
                <th className="py-3 px-2">Estado</th>
                <th className="py-3 px-2">Trabajador</th>
                <th className="py-3 px-2">Fecha y Hora</th>
                <th className="py-3 px-2">Motivo</th>
                <th className="py-3 px-2 text-center">Prioridad</th>
                <th className="py-3 px-2 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-xs">
              {citas.map((cita) => {
                const isOverdue = !cita.completada && cita.fecha < todayStr;
                return (
                  <tr key={cita.id} className={`hover:bg-slate-50/55 transition-colors ${cita.completada ? 'bg-slate-50/30' : ''}`}>
                    <td className="py-3 px-2">
                      {cita.completada ? (
                        <span className="inline-flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full font-medium text-[10px]">
                          <CheckCircle className="w-3 h-3" /> Realizada
                        </span>
                      ) : (
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-medium text-[10px] ${isOverdue ? 'bg-rose-100 text-rose-700 animate-pulse' : 'bg-amber-50 text-amber-700'}`}>
                          <Clock className="w-3 h-3" /> {isOverdue ? 'Atrasada' : 'Pendiente'}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-2">
                      <div className="font-medium text-slate-700">{cita.trabajadorNombre}</div>
                      <div className="text-[10px] text-slate-400">ID: {cita.trabajadorId}</div>
                    </td>
                    <td className="py-3 px-2 whitespace-nowrap text-slate-600 font-mono text-[11px]">
                      {cita.fecha} &middot; {cita.hora}
                    </td>
                    <td className="py-3 px-2 max-w-xs text-slate-500 truncate" title={cita.motivo}>
                      {cita.motivo}
                    </td>
                    <td className="py-3 px-2 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${
                        cita.prioridad === 'Alta' ? 'bg-rose-50 text-rose-600 border border-rose-100' :
                        cita.prioridad === 'Media' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                        'bg-blue-50 text-blue-600 border border-blue-100'
                      }`}>
                        {cita.prioridad}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-right whitespace-nowrap">
                      <div className="flex justify-end gap-2">
                        {!cita.completada && (
                          <button
                            onClick={() => onCompletarCita(cita.id)}
                            className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded px-2 py-1 text-[10px] font-medium transition-colors"
                          >
                            Completar
                          </button>
                        )}
                        <button
                          onClick={() => onBorrarCita(cita.id)}
                          className="p-1 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
                          title="Eliminar cita"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
