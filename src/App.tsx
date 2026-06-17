/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Briefcase, 
  Users, 
  BarChart, 
  Calendar, 
  Sparkles, 
  ShieldCheck, 
  UserPlus, 
  Lock, 
  FileSpreadsheet, 
  Heart,
  HelpCircle
} from 'lucide-react';

import { Trabajador, CitaAlerta } from './types';
import { INITIAL_TRABAJADORES, INITIAL_CITAS } from './data';
import { encryptData, decryptData, DEFAULT_SECRET_KEY } from './utils/crypto';

// Modules
import DashboardSocial from './components/DashboardSocial';
import ListaTrabajadores from './components/ListaTrabajadores';
import FormTrabajador from './components/FormTrabajador';
import ModuloAlertas from './components/ModuloAlertas';
import AIReportesManager from './components/AIReportesManager';
import SecurityCenter from './components/SecurityCenter';
import CompanyLogo from './components/CompanyLogo';

export default function App() {
  // Navigation
  const [currentTab, setCurrentTab] = useState<'dashboard' | 'trabajadores' | 'nuevo' | 'citas' | 'ai-reports' | 'seguridad'>('dashboard');

  // Branding Integration
  const [companyName, setCompanyName] = useState<string>(() => {
    return localStorage.getItem('COMPANY_NAME') || 'SocioMetric';
  });
  const [companySlogan, setCompanySlogan] = useState<string>(() => {
    return localStorage.getItem('COMPANY_SLOGAN') || 'Asistencia Social y Salud';
  });
  const [companyLogo, setCompanyLogo] = useState<string>(() => {
    return localStorage.getItem('COMPANY_LOGO') || '';
  });
  const [brandColor, setBrandColor] = useState<string>(() => {
    return localStorage.getItem('COMPANY_BRAND_COLOR') || 'indigo';
  });

  // Save branding states when changed
  useEffect(() => {
    localStorage.setItem('COMPANY_NAME', companyName);
  }, [companyName]);

  useEffect(() => {
    localStorage.setItem('COMPANY_SLOGAN', companySlogan || '');
  }, [companySlogan]);

  useEffect(() => {
    localStorage.setItem('COMPANY_LOGO', companyLogo || '');
  }, [companyLogo]);

  useEffect(() => {
    localStorage.setItem('COMPANY_BRAND_COLOR', brandColor || 'indigo');
  }, [brandColor]);

  // Encryption key
  const [passphrase, setPassphrase] = useState<string>(() => {
    return localStorage.getItem('SECURE_SOC_KEY') || DEFAULT_SECRET_KEY;
  });

  // Base state
  const [trabajadores, setTrabajadores] = useState<Trabajador[]>([]);
  const [citas, setCitas] = useState<CitaAlerta[]>([]);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // Raw cipher preview
  const [rawStoragePreview, setRawStoragePreview] = useState<string>('');

  // Initial load with fallback decrypt
  useEffect(() => {
    // 1. Load Trabajadores
    const rawTrab = localStorage.getItem('SECURE_TRAB_DATA');
    let loadedTrabajadores = INITIAL_TRABAJADORES;
    if (rawTrab) {
      try {
        const decrypted = decryptData(rawTrab, passphrase);
        loadedTrabajadores = JSON.parse(decrypted);
      } catch (err) {
        console.warn("Key changed or corruption detected. Fallback to default index.");
        loadedTrabajadores = INITIAL_TRABAJADORES;
      }
    } else {
      loadedTrabajadores = INITIAL_TRABAJADORES;
    }
    setTrabajadores(loadedTrabajadores);

    // 2. Load Citas
    const rawCitas = localStorage.getItem('SECURE_CITA_DATA');
    let loadedCitas = INITIAL_CITAS;
    if (rawCitas) {
      try {
        const decrypted = decryptData(rawCitas, passphrase);
        loadedCitas = JSON.parse(decrypted);
      } catch (err) {
        loadedCitas = INITIAL_CITAS;
      }
    } else {
      loadedCitas = INITIAL_CITAS;
    }
    setCitas(loadedCitas);
    setIsLoaded(true);
  }, [passphrase]);

  // Sync state changes with Encrypted storage
  useEffect(() => {
    if (!isLoaded) return;

    // Encrypt and store trabajadores
    const trabString = JSON.stringify(trabajadores);
    const encryptedTrab = encryptData(trabString, passphrase);
    localStorage.setItem('SECURE_TRAB_DATA', encryptedTrab);

    // Encrypt and store citas
    const citasString = JSON.stringify(citas);
    const encryptedCitas = encryptData(citasString, passphrase);
    localStorage.setItem('SECURE_CITA_DATA', encryptedCitas);

    // Save actual key persistent
    localStorage.setItem('SECURE_SOC_KEY', passphrase);

    // Set preview
    setRawStoragePreview(encryptedTrab.substring(0, 150) + "...\n[SECCIÓN DE ENCRIPTADO ADICIONAL SEGURO DE CITAS Y EXPEDIENTES]");
  }, [trabajadores, citas, passphrase, isLoaded]);

  // Handler functions
  const handleSaveTrabajador = (t: Trabajador) => {
    const exists = trabajadores.some(item => item.id === t.id);
    let nuevoConjunto: Trabajador[];

    if (exists) {
      nuevoConjunto = trabajadores.map(item => item.id === t.id ? t : item);
    } else {
      nuevoConjunto = [t, ...trabajadores];
    }

    setTrabajadores(nuevoConjunto);
    setCurrentTab('trabajadores');
    alert("Expediente familiar guardado y encriptado con éxito.");
  };

  const handleDeleteTrabajador = (id: string) => {
    setTrabajadores(trabajadores.filter(item => item.id !== id));
    setCitas(citas.filter(item => item.trabajadorId !== id)); // clear related appointments
  };

  const handleUpdateTrabajador = (t: Trabajador) => {
    setTrabajadores(trabajadores.map(item => item.id === t.id ? t : item));
  };

  const handleAddCita = (nuevaCita: Omit<CitaAlerta, 'id' | 'notificado'>) => {
    const cita: CitaAlerta = {
      ...nuevaCita,
      id: "CIT_" + Date.now(),
      notificado: false
    };
    setCitas([cita, ...citas]);
  };

  const handleCompletarCita = (id: string) => {
    setCitas(citas.map(c => c.id === id ? { ...c, completada: true } : c));
  };

  const handleBorrarCita = (id: string) => {
    setCitas(citas.filter(c => c.id !== id));
  };

  // Safe reset to rebuild demo data if needed
  const handleResetDemoData = () => {
    if (confirm("¿Estás seguro de que quieres restablecer los datos de demostración? Esto sobreescribirá tus cambios locales actuales.")) {
      setTrabajadores(INITIAL_TRABAJADORES);
      setCitas(INITIAL_CITAS);
      setPassphrase(DEFAULT_SECRET_KEY);
      localStorage.removeItem('SECURE_TRAB_DATA');
      localStorage.removeItem('SECURE_CITA_DATA');
      localStorage.removeItem('SECURE_SOC_KEY');
      alert("Se restablecieron las condiciones de ejemplo y el cifrado con éxito.");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans flex flex-col md:flex-row overflow-hidden md:h-screen selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Mobile Top Header (only visible on small screens < md) */}
      <header className="md:hidden bg-white border-b border-slate-200 px-4 py-3 shrink-0 flex items-center justify-between z-10 shadow-sm">
        <div className="flex items-center gap-2">
          <CompanyLogo logo={companyLogo} name={companyName} color={brandColor} className="w-7 h-7 text-[10px] font-extrabold" />
          <span className="font-bold text-slate-800 text-sm tracking-tight">{companyName}</span>
        </div>
        
        {/* Mobile Horizontal Tab Navigation Row */}
        <div className="flex gap-1 overflow-x-auto max-w-[65%] scrollbar-none py-1">
          <button
            onClick={() => setCurrentTab('dashboard')}
            className={`px-2.5 py-1 rounded text-[11px] font-semibold shrink-0 transition-all ${
              currentTab === 'dashboard' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500'
            }`}
          >
            Métricas
          </button>
          <button
            onClick={() => setCurrentTab('trabajadores')}
            className={`px-2.5 py-1 rounded text-[11px] font-semibold shrink-0 transition-all ${
              currentTab === 'trabajadores' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500'
            }`}
          >
            Expedientes
          </button>
          <button
            onClick={() => setCurrentTab('nuevo')}
            className={`px-2.5 py-1 rounded text-[11px] font-semibold shrink-0 transition-all ${
              currentTab === 'nuevo' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500'
            }`}
          >
            Nuevo+
          </button>
          <button
            onClick={() => setCurrentTab('citas')}
            className={`px-2.5 py-1 rounded text-[11px] font-semibold shrink-0 transition-all ${
              currentTab === 'citas' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500'
            }`}
          >
            Citas
          </button>
          <button
            onClick={() => setCurrentTab('ai-reports')}
            className={`px-2.5 py-1 rounded text-[11px] font-semibold shrink-0 transition-all ${
              currentTab === 'ai-reports' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500'
            }`}
          >
            Reportes IA
          </button>
          <button
            onClick={() => setCurrentTab('seguridad')}
            className={`px-2.5 py-1 rounded text-[11px] font-semibold shrink-0 transition-all ${
              currentTab === 'seguridad' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500'
            }`}
          >
            Marca
          </button>
        </div>
      </header>

      {/* Desktop Left Sidebar (visible on md screens and up) */}
      <aside className="hidden md:flex w-64 bg-white border-r border-slate-200 flex-col shrink-0 h-screen sticky top-0">
        <div className="p-6 flex-1 flex flex-col">
          {/* Brand logo */}
          <div className="flex items-center gap-2.5 mb-8">
            <CompanyLogo logo={companyLogo} name={companyName} color={brandColor} className="w-9 h-9 text-xs font-black shrink-0" />
            <div className="min-w-0">
              <h1 className="text-sm font-extrabold tracking-tight text-slate-800 leading-tight truncate">{companyName}</h1>
              {companySlogan && (
                <span className="text-[9px] text-slate-400 font-semibold block truncate leading-none mt-0.5">{companySlogan}</span>
              )}
            </div>
          </div>

          {/* Nav links */}
          <nav className="space-y-1">
            <button
              onClick={() => setCurrentTab('dashboard')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium text-xs transition-colors text-left ${
                currentTab === 'dashboard' ? 'bg-indigo-50 text-indigo-700 font-bold' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <BarChart className="w-4 h-4 text-slate-500 group-hover:text-indigo-600" />
              Métricas y Analíticas
            </button>
            <button
              onClick={() => setCurrentTab('trabajadores')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium text-xs transition-colors text-left ${
                currentTab === 'trabajadores' ? 'bg-indigo-50 text-indigo-700 font-bold' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Users className="w-4 h-4 text-slate-500" />
              Expedientes y Seguimientos
            </button>
            <button
              onClick={() => setCurrentTab('nuevo')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium text-xs transition-colors text-left ${
                currentTab === 'nuevo' ? 'bg-indigo-50 text-indigo-700 font-bold' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              Registrar Expediente
            </button>
            <button
              onClick={() => setCurrentTab('citas')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium text-xs transition-colors text-left ${
                currentTab === 'citas' ? 'bg-indigo-50 text-indigo-700 font-bold' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Calendar className="w-4 h-4" />
              Recordatorios y Citas
            </button>
            <button
              onClick={() => setCurrentTab('ai-reports')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium text-xs transition-all text-left ${
                currentTab === 'ai-reports' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Sparkles className="w-4 h-4 animate-pulse" />
              Reportes Gerenciales IA
            </button>
            <div className="py-2">
              <div className="h-px bg-slate-100 my-1" />
            </div>
            <button
              onClick={() => setCurrentTab('seguridad')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium text-xs transition-colors text-left ${
                currentTab === 'seguridad' ? 'bg-indigo-50 text-indigo-700 font-bold' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Lock className="w-4 h-4" />
              Ajustes y Personalización
            </button>
          </nav>

          {/* Bottom active encryption guard */}
          <div className="mt-auto pt-6">
            <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Cifrado AES-GCM</span>
              </div>
              <p className="text-[10px] text-slate-500 leading-relaxed font-semibold">
                Toda la base local se encripta mediante llave simétrica de 256 bits.
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Frame (Right Column) */}
      <div className="flex-1 flex flex-col min-w-0 md:h-screen overflow-y-auto">
        
        {/* Modern minimal master top header */}
        <header className="hidden md:flex h-16 bg-white border-b border-slate-200 px-8 items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-indigo-500 rounded-full" />
            <h2 className="text-sm font-bold text-slate-800 tracking-tight">
              {currentTab === 'dashboard' && 'Panel de Analíticas Socioeconómicas'}
              {currentTab === 'trabajadores' && 'Búsqueda de Expedientes y Seguimientos'}
              {currentTab === 'nuevo' && 'Registro de Ficha Sociofamiliar'}
              {currentTab === 'citas' && 'Calendario de Recordatorios Psicosociales'}
              {currentTab === 'ai-reports' && 'Modelado y Diagnósticos con Inteligencia Artificial'}
              {currentTab === 'seguridad' && 'Identidad de Marca y Ajustes del Sistema'}
            </h2>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-500 font-medium">
            <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-100 font-mono text-[10px]">
              <Lock className="w-3.5 h-3.5 text-emerald-500" />
              <span>Protección Activa</span>
            </div>
            <button
              onClick={() => setCurrentTab('seguridad')}
              className="text-[11px] text-indigo-600 hover:text-indigo-800 font-bold transition-colors"
            >
              Marca y Logotipo
            </button>
            <div className="h-4 w-px bg-slate-200" />
            <span className="font-semibold text-slate-700">Coordinación de Talento Humano</span>
            <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 font-bold flex items-center justify-center border border-indigo-100 text-[11px] shadow-sm">
              CT
            </div>
          </div>
        </header>

        {/* Dynamic Warning Notification banner */}
        <div className="bg-slate-950 border-b border-slate-800 px-6 py-2.5 shrink-0 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-[11px] text-slate-300">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
            <span className="font-semibold text-slate-100">Canal de Acceso Social Protegido</span>
            <span className="hidden sm:inline text-slate-700">|</span>
            <span className="text-slate-400">Toda la base local se encripta mediante algoritmo AES-GCM autónomo</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-slate-400 font-medium">Cripto GCM: <strong className="text-white">Activa (256-bit)</strong></span>
          </div>
        </div>

        {/* Main Content Component Viewport */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto">
          {currentTab === 'dashboard' && <DashboardSocial trabajadores={trabajadores} />}
          
          {currentTab === 'trabajadores' && (
            <ListaTrabajadores 
              trabajadores={trabajadores} 
              onUpdateTrabajador={handleUpdateTrabajador} 
              onDeleteTrabajador={handleDeleteTrabajador}
              companyName={companyName}
              companySlogan={companySlogan}
              companyLogo={companyLogo}
            />
          )}

          {currentTab === 'nuevo' && (
            <FormTrabajador 
              onSave={handleSaveTrabajador} 
              onCancel={() => setCurrentTab('trabajadores')} 
            />
          )}

          {currentTab === 'citas' && (
            <ModuloAlertas 
              citas={citas} 
              trabajadores={trabajadores} 
              onAddCita={handleAddCita} 
              onCompletarCita={handleCompletarCita} 
              onBorrarCita={handleBorrarCita}
            />
          )}

          {currentTab === 'ai-reports' && <AIReportesManager trabajadores={trabajadores} />}

          {currentTab === 'seguridad' && (
            <SecurityCenter 
              passphrase={passphrase} 
              setPassphrase={setPassphrase} 
              rawStoragePreview={rawStoragePreview} 
              companyName={companyName}
              setCompanyName={setCompanyName}
              companySlogan={companySlogan}
              setCompanySlogan={setCompanySlogan}
              companyLogo={companyLogo}
              setCompanyLogo={setCompanyLogo}
              brandColor={brandColor}
              setBrandColor={setBrandColor}
            />
          )}
        </main>

        {/* Minimal Footer */}
        <footer className="bg-white border-t border-slate-200 px-6 sm:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] text-slate-400 shrink-0">
          <div className="text-center sm:text-left space-y-1">
            <p>© 2026 {companyName} - Registro de Condiciones Socioeconómicas y Psicosociales. Protección de Privacidad.</p>
            <p className="font-semibold text-slate-500">Este producto es propiedad de MG Servicios Integrales C.A. Licenciado para el uso exclusivo de CASAGRI DE LARA C.A</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={handleResetDemoData}
              className="text-slate-400 hover:text-indigo-600 font-semibold cursor-pointer"
            >
              Restablecer Valores de Ejemplo
            </button>
            <span className="text-slate-200">|</span>
            <span className="font-semibold text-indigo-600 flex items-center gap-1">
              <ShieldCheck className="w-4 h-4" />
              Protección Local Asegurada
            </span>
          </div>
        </footer>

      </div>

    </div>
  );
}
