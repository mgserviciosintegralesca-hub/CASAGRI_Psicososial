import React, { useState } from 'react';
import { Shield, Key, Eye, EyeOff, Lock, Unlock, Database, Building, Upload, Palette, Check, Trash2, HelpCircle } from 'lucide-react';
import { DEFAULT_SECRET_KEY } from '../utils/crypto';
import CompanyLogo from './CompanyLogo';

interface SecurityCenterProps {
  passphrase: string;
  setPassphrase: (val: string) => void;
  rawStoragePreview: string; // The literal stringified encrypted data
  companyName: string;
  setCompanyName: (val: string) => void;
  companySlogan: string;
  setCompanySlogan: (val: string) => void;
  companyLogo: string;
  setCompanyLogo: (val: string) => void;
  brandColor: string;
  setBrandColor: (val: string) => void;
}

export default function SecurityCenter({ 
  passphrase, 
  setPassphrase, 
  rawStoragePreview,
  companyName,
  setCompanyName,
  companySlogan,
  setCompanySlogan,
  companyLogo,
  setCompanyLogo,
  brandColor,
  setBrandColor
}: SecurityCenterProps) {
  const [showPass, setShowPass] = useState(false);
  const [isChanging, setIsChanging] = useState(false);
  const [tempPass, setTempPass] = useState(passphrase);

  const colors = [
    { id: 'indigo', label: 'Índigo', bgClass: 'bg-indigo-600' },
    { id: 'emerald', label: 'Esmeralda', bgClass: 'bg-emerald-600' },
    { id: 'rose', label: 'Rosa Cuidado', bgClass: 'bg-rose-600' },
    { id: 'violet', label: 'Violeta Tecnológico', bgClass: 'bg-violet-600' },
    { id: 'slate', label: 'Gris Carbón', bgClass: 'bg-slate-700' }
  ];

  const handleSavePass = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempPass.trim().length < 8) {
      alert("La clave de encriptación debe tener al menos 8 caracteres por seguridad.");
      return;
    }
    setPassphrase(tempPass);
    setIsChanging(false);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 1.5 * 1024 * 1024) {
        alert("Por favor cargue una imagen menor a 1.5 MB para asegurar un correcto rendimiento del navegador.");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setCompanyLogo(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClearLogo = () => {
    if (confirm("¿Desea eliminar el logotipo personalizado y regresar al monograma dinámico por default?")) {
      setCompanyLogo('');
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. SECCIÓN DE ENCRIPTADO Y PRIVACIDAD */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-800">Centro de Privacidad y Encriptación</h2>
            <p className="text-xs text-slate-500">Protección criptográfica simétrica de nivel gubernamental AES-256 (Local)</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          {/* Passphrase manager */}
          <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
            <h3 className="font-medium text-slate-700 text-sm mb-3 flex items-center gap-1.5">
              <Key className="w-4 h-4 text-indigo-500" />
              Clave Maestra del Equipo de Trabajo Social
            </h3>
            <p className="text-xs text-slate-500 mb-4 font-sans leading-relaxed">
              Toda la información personal (antecedentes de salud mental, ingresos, tratamientos médicos familiares) se encripta de forma transparente en el navegador antes de escribirse en el disco local (`localStorage`). Nadie sin esta clave podrá leer la información.
            </p>

            {!isChanging ? (
              <div className="flex items-center justify-between bg-white px-3 py-2 rounded-lg border border-slate-200">
                <span className="font-mono text-xs text-slate-600 tracking-widest">
                  {showPass ? passphrase : "••••••••••••••••••••"}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowPass(!showPass)}
                    className="text-slate-400 hover:text-slate-600 p-1 rounded hover:bg-slate-100 transition-colors"
                    title={showPass ? "Ocultar clave" : "Mostrar clave"}
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => {
                      setTempPass(passphrase);
                      setIsChanging(true);
                    }}
                    className="text-xs font-medium text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-2 py-1 rounded"
                  >
                    Cambiar
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSavePass} className="space-y-3">
                <div className="relative">
                  <input
                    type={showPass ? "text" : "password"}
                    value={tempPass}
                    onChange={(e) => setTempPass(e.target.value)}
                    className="w-full text-xs font-mono px-3 py-2 pr-10 border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="Ingrese nueva contraseña..."
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-2.5 top-2 hover:text-slate-600 text-slate-400"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <div className="flex gap-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setIsChanging(false)}
                    className="px-2.5 py-1 text-slate-500 hover:text-slate-700 text-xs"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-xs font-medium"
                  >
                    Guardar Llave
                  </button>
                </div>
              </form>
            )}

            {passphrase === DEFAULT_SECRET_KEY && (
              <div className="mt-3 p-2 bg-amber-50 rounded text-[11px] text-amber-700 border border-amber-100 font-semibold">
                ⚠️ Usando clave por defecto. Se recomienda configurar una contraseña personalizada para entornos corporativos reales.
              </div>
            )}
          </div>

          {/* Live Hex preview */}
          <div className="bg-slate-900 text-slate-300 rounded-xl p-5 font-mono text-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2 border-b border-slate-800 pb-2">
                <span className="flex items-center gap-1">
                  <Database className="w-3.5 h-3.5 text-emerald-400" />
                  VISTA PREVIA DE BASE DE DATOS LOCAL
                </span>
                <span className="flex items-center gap-1 text-emerald-400">
                  <Lock className="w-3 h-3" /> ENCRIPTADA
                </span>
              </div>
              <p className="text-[10px] text-slate-500 mb-3 leading-relaxed">
                Los datos sin encriptar no existen en las herramientas del navegador. Así ven los terceros tus registros en disco:
              </p>
            </div>

            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-[10px] text-indigo-400 break-all select-all h-28 overflow-y-auto font-mono scrollbar-thin scrollbar-thumb-slate-800">
              {rawStoragePreview || "Esperando datos..."}
            </div>

            <div className="flex items-center gap-1.5 mt-2.5 text-[10px] text-emerald-500 bg-emerald-950/40 p-1.5 px-2.5 rounded border border-emerald-900/50">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              Integridad digital garantizada con firma SHA-256 e identificador de cifrado.
            </div>
          </div>
        </div>
      </div>

      {/* 2. INSTALACIÓN / PERSONALIZACIÓN DE MARCA Y LOGO */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
            <Building className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-800">Identidad Corporativa y Personalización</h2>
            <p className="text-xs text-slate-500">Ajuste el nombre y logotipo de su marca para los reportes gerenciales, PDF y la barra de navegación</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          
          {/* Form left */}
          <div className="lg:col-span-2 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Nombre de la Empresa o Institución</label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value || "SocioMetric")}
                placeholder="Ej: SocioMetric S.A. / Fundación Bienestar"
                className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Eslogan o Subtítulo Institucional</label>
              <input
                type="text"
                value={companySlogan}
                onChange={(e) => setCompanySlogan(e.target.value)}
                placeholder="Ej: Gestión de Asistencia Laboral y Salud Mental"
                className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors font-medium"
              />
            </div>

            {/* Color Presets */}
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                Paleta de Color Monograma (Cuando no hay imagen)
              </label>
              <div className="flex flex-wrap gap-2">
                {colors.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setBrandColor(c.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs transition-all ${
                      brandColor === c.id 
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-800 font-bold' 
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span className={`w-3 h-3 rounded-full ${c.bgClass}`} />
                    {c.label}
                    {brandColor === c.id && <Check className="w-3.5 h-3.5 ml-0.5 text-indigo-700" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Upload Section */}
            <div className="border border-dashed border-slate-200 rounded-xl p-4 bg-slate-50/50">
              <label className="block text-xs font-bold text-slate-700 mb-1">Cargar Logotipo Oficial</label>
              <p className="text-[10px] text-slate-500 mb-3">
                Cargue una imagen (PNG, JPG) para reescribir permanentemente el monograma y usar este logo en la cabecera del sistema y en las fichas PDF exportadas.
              </p>
              
              <div className="flex items-center gap-3">
                <input
                  type="file"
                  id="brandLogoUpload"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
                <label
                  htmlFor="brandLogoUpload"
                  className="flex items-center gap-1.5 cursor-pointer bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-xs font-bold transition-colors select-none"
                >
                  <Upload className="w-4 h-4 text-slate-600" />
                  Elegir Imagen Corporativa
                </label>

                {companyLogo && (
                  <button
                    type="button"
                    onClick={handleClearLogo}
                    className="flex items-center gap-1 text-xs text-rose-600 hover:text-white hover:bg-rose-600 border border-rose-200 bg-white px-3 py-2 rounded-lg font-bold transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Quitar Logotipo
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Real-time Preview display right */}
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-bold text-slate-700 mb-2 uppercase tracking-wide border-b border-slate-200 pb-1.5">
                VISTA PREVIA DE EXPEDIENTES EN TIEMPO REAL
              </h4>
              <p className="text-[11px] text-slate-500 mb-4">
                Así lucirá su barra de navegación y membrete de documentos:
              </p>
              
              {/* Sidebar Preview box */}
              <div className="bg-white p-4 rounded-xl border border-slate-200/50 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5">
                  <CompanyLogo 
                    logo={companyLogo} 
                    name={companyName} 
                    color={brandColor} 
                    className="w-9 h-9 text-sm font-extrabold" 
                  />
                  <div>
                    <h5 className="text-xs font-extrabold text-slate-800 leading-tight">{companyName}</h5>
                    <p className="text-[9px] text-slate-400 font-medium leading-none mt-0.5">
                      {companySlogan || 'Asistencia Social y Salud'}
                    </p>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mb-1">Encabezado de Impresión PDF:</div>
                  <div className="bg-slate-900 text-white rounded p-2 text-[10px] space-y-0.5">
                    <div className="font-bold text-indigo-400 truncate uppercase">{companyName}</div>
                    <div className="text-[7.5px] text-slate-400 truncate">EXPEDIENTE SOCIOFAMILIAR &bull; {companySlogan || 'Protección local'}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 p-2.5 bg-indigo-50/60 rounded-xl text-[10px] text-indigo-700 leading-relaxed font-semibold">
              ✨ Los cambios se graban localmente y se aplican de inmediato en todas las secciones de la plataforma informática.
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

