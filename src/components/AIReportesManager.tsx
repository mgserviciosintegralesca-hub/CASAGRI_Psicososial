import React, { useState } from 'react';
import { Sparkles, Brain, Download, HelpCircle, Loader2, AlertCircle } from 'lucide-react';
import { Trabajador } from '../types';

interface AIReportesManagerProps {
  trabajadores: Trabajador[];
}

export default function AIReportesManager({ trabajadores }: AIReportesManagerProps) {
  const [loading, setLoading] = useState(false);
  const [reporte, setReporte] = useState<string | null>(null);
  const [errorInput, setErrorInput] = useState<string | null>(null);
  const [demoMode, setDemoMode] = useState(false);

  const handleGenerateReport = async () => {
    if (trabajadores.length === 0) {
      alert("No hay trabajadores registrados para analizar. Registre al menos uno.");
      return;
    }

    setLoading(true);
    setErrorInput(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ trabajadores }),
      });

      if (!response.ok) {
        throw new Error(`Error en el servidor: ${response.statusText}`);
      }

      const result = await response.json();
      setReporte(result.report);
      setDemoMode(result.mockMode || false);
    } catch (err: any) {
      console.error(err);
      setErrorInput("No pudimos conectar con el servidor de análisis o el tiempo de espera expiró. Intente de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  // Safe markdown bullet split-renderer for polished styling without library bloat
  const compileMarkdownToHtml = (markdownText: string) => {
    const lines = markdownText.split('\n');
    return lines.map((line, idx) => {
      const trimmed = line.trim();
      
      // Headers
      if (trimmed.startsWith('# ')) {
        return <h1 key={idx} className="text-xl font-bold text-slate-800 border-b border-indigo-100 pb-2 mt-6 mb-3 font-sans tracking-tight">{trimmed.replace('# ', '')}</h1>;
      }
      if (trimmed.startsWith('## ')) {
        return <h2 key={idx} className="text-base font-semibold text-slate-700 mt-5 mb-2 font-sans tracking-tight">{trimmed.replace('## ', '')}</h2>;
      }
      if (trimmed.startsWith('### ')) {
        return <h3 key={idx} className="text-sm font-bold text-indigo-700 mt-4 mb-1.5 font-sans">{trimmed.replace('### ', '')}</h3>;
      }

      // Strong styling inline replacement
      let formattedLine: React.ReactNode = trimmed;
      if (trimmed.includes('**')) {
        const parts = trimmed.split('**');
        formattedLine = parts.map((part, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} className="text-slate-800 font-semibold">{part}</strong> : part);
      }

      // Warning or Callout
      if (trimmed.startsWith('⚠️')) {
        return (
          <div key={idx} className="bg-amber-50/70 border border-amber-200 text-amber-800 rounded-xl p-3 my-3 text-xs leading-relaxed font-sans">
            {formattedLine}
          </div>
        );
      }

      // Bullets
      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        const itemText = trimmed.substring(2);
        let bulletContent: React.ReactNode = itemText;
        if (itemText.includes('**')) {
          const parts = itemText.split('**');
          bulletContent = parts.map((part, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} className="text-slate-800 font-semibold">{part}</strong> : part);
        }
        return (
          <ul key={idx} className="list-disc pl-5 my-1.5 text-xs text-slate-600 leading-relaxed font-sans">
            <li>{bulletContent}</li>
          </ul>
        );
      }

      // Safe paragraphs
      if (trimmed === '') {
        return <div key={idx} className="h-2" />;
      }

      // Standard text line
      return <p key={idx} className="text-xs text-slate-600 leading-relaxed mb-1.5 font-sans">{formattedLine}</p>;
    });
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    printWindow.document.write(`
      <html>
        <head>
          <title>Reporte de Bienestar por Inteligencia Artificial - Corporativo</title>
          <style>
            body { font-family: 'Helvetica Neue', Arial, sans-serif; padding: 40px; color: #334155; line-height: 1.6; }
            h1 { font-size: 24px; color: #1e293b; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; }
            h2 { font-size: 18px; color: #475569; margin-top: 30px; }
            h3 { font-size: 14px; color: #4f46e5; }
            p, li { font-size: 13px; color: #475569; }
            ul { padding-left: 20px; }
            .info-box { background: #f8fafc; border-left: 4px solid #4f46e5; padding: 15px; margin: 20px 0; font-size: 12px; }
            .footer { margin-top: 50px; font-size: 11px; text-align: center; color: #94a3b8; border-top: 1px dashed #e2e8f0; padding-top: 15px; }
          </style>
        </head>
        <body>
          <div style="text-align: right; font-size: 11px; color: #94a3b8;">Confidencial - Uso Interno de Recursos Humanos</div>
          <h2>INFORME SOCIOECONÓMICO DE LA FUERZA LABORAL</h2>
          <div class="info-box">
            Generado automáticamente en tiempo real: ${new Date().toLocaleDateString()} a las ${new Date().toLocaleTimeString()}<br/>
            Muestra total de empleados encuestados: ${trabajadores.length} registrados<br/>
            Algoritmo de análisis: Gemini 3.5 LLM Assistant
          </div>
          <div>
            ${reporte ? reporte.replace(/\n/g, '<br/>') : ''}
          </div>
          <div class="footer">
            Sistema de Reportes Corporativo de Bienestar y Condiciones Psicosociales © 2026. Todos los derechos reservados.
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-50 pb-5 mb-5">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
            <Sparkles className="w-6 h-6 shrink-0" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-800">Reportes Automatizados con Inteligencia Artificial</h2>
            <p className="text-xs text-slate-500">Compilación y cruce de datos psicosociales en tiempo real para decisiones gerenciales</p>
          </div>
        </div>

        <button
          onClick={handleGenerateReport}
          disabled={loading}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-all shadow-md disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Procesando Métricas...
            </>
          ) : (
            <>
              <Brain className="w-4 h-4" />
              Generar Diagnóstico de IA
            </>
          )}
        </button>
      </div>

      {!reporte && !loading && (
        <div className="text-center py-10 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200 p-6 leading-relaxed">
          <Sparkles className="w-8 h-8 text-indigo-400 mx-auto mb-3 animate-pulse" />
          <h4 className="text-xs font-semibold text-slate-700">Listo para Compilar Reportes</h4>
          <p className="text-[11px] text-slate-400 max-w-md mx-auto mt-1 leading-relaxed">
            Nuestro motor de IA evaluará la vivienda, ingresos, escolaridad e historial de salud mental familiar para compilar sugerencias precisas ajustadas a tu base actual de <strong>{trabajadores.length}</strong> trabajadores.
          </p>
        </div>
      )}

      {loading && (
        <div className="space-y-4 py-8 text-center max-w-sm mx-auto">
          <div className="relative inline-flex items-center justify-center">
            <div className="w-12 h-12 rounded-full border-4 border-slate-100 border-t-indigo-500 animate-spin" />
            <Sparkles className="w-5 h-5 text-indigo-500 absolute animate-pulse" />
          </div>
          <div>
            <h4 className="text-xs font-semibold text-slate-800">Cotejando factores sociofamiliares</h4>
            <div className="text-[10px] text-slate-400 space-y-1 mt-1 font-sans">
              <p>• Categorizando dependientes con rezago educativo...</p>
              <p>• Evaluando criticismo de deudas financieras...</p>
              <p>• Cruzando tratamientos de salud mental de familiares...</p>
            </div>
          </div>
        </div>
      )}

      {errorInput && (
        <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-rose-700 text-xs flex items-center gap-3 mb-4">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <div>{errorInput}</div>
        </div>
      )}

      {reporte && !loading && (
        <div className="space-y-4 animate-fade-in">
          {demoMode && (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-xs flex items-start gap-2.5">
              <span className="text-base text-amber-500">💡</span>
              <div>
                <strong>Modo Demo Local:</strong> Para usar la potencia inteligente sin restricciones de costo, defina la variable <code className="bg-amber-100 px-1 rounded font-mono text-[10px]">GEMINI_API_KEY</code> en la barra de Ajustes de la aplicación.
              </div>
            </div>
          )}

          <div className="flex justify-between items-center bg-slate-50 p-3 px-4 rounded-xl border border-slate-100">
            <span className="text-xs text-slate-500">
              Cruce completado de <strong>{trabajadores.length}</strong> expedientes con IA generativa.
            </span>
            <button
              onClick={handlePrint}
              className="flex items-center gap-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 p-2 py-1.5 rounded-lg text-xs font-semibold transition-colors shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              Imprimir / Exportar Reporte
            </button>
          </div>

          <div className="bg-slate-50/40 border border-slate-100 rounded-2xl p-6 md:p-8 max-h-[600px] overflow-y-auto shadow-inner text-slate-700">
            {compileMarkdownToHtml(reporte)}
          </div>
        </div>
      )}
    </div>
  );
}
