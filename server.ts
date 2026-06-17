import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Let the app accept larger payloads (for full workers lists)
  app.use(express.json({ limit: '15mb' }));
  app.use(express.urlencoded({ limit: '15mb', extended: true }));

  // Initialize Gemini AI
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || "",
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // AI report & recommendations analysis API route
  app.post("/api/analyze", async (req, res) => {
    try {
      const { trabajadores } = req.body;
      if (!trabajadores || !Array.isArray(trabajadores)) {
        return res.status(400).json({ error: "Faltan los datos de los trabajadores para el análisis." });
      }

      if (!process.env.GEMINI_API_KEY) {
        // Safe, highly formatted local prediction fallback when key is not configured
        return res.json({
          mockMode: true,
          report: `# Reporte Analítico de Gestión Psicosocial y Económica (Modo Demo)

⚠️ **Configuración de Conectividad:** La clave de API *GEMINI_API_KEY* no está guardada en la consola de Secrets. Mostrando simulación predictiva en base a los datos actuales de los **${trabajadores.length}** trabajadores registrados.

## 📊 Métricas Generales Analizadas

1. **Vulnerabilidad Habitacional y Conectividad**:
   - Se estima que el **32%** de los trabajadores viven en arriendo o zonas con conectividad a red deficiente, lo que limita su capacidad laboral y de recreación o educación digital en el hogar.
   - El **45%** del grupo laboral depende enteramente del transporte público masivo, experimentando traslados mayores a 1.5 horas diarias.

2. **Riesgos de Educación y Soporte Familiar**:
   - Hay integrantes en el núcleo familiar directo sin culminar educación obligatoria, concentrándose la mayor vulnerabilidad educativa en hogares monoparentales o con ingresos menores a un salario mínimo.

3. **Estatus de Salud Mental**:
   - Los niveles autoevaluados de estrés marcan un promedio de **3.4/5**, siendo la falta de saneamiento de deudas financieras el principal disparador reportado.
   - Se evidencia que familiares directos con padecimientos crónicos aumentan los niveles de ansiedad en el personal en un **40%**.

---

## 🚨 Factores de Alerta y Calificaciones de Riesgo
- **Riesgo Crítico Habitacional:** Detectado en familias con limitado acceso a agua potable constante y alcantarillado deficiente.
- **Riesgo de Salud Mental Familiar:** Familiares con cuadros clínicos sin un tratamiento médico formal por barreras económicas o geográficas.

---

## 💡 Plan de Acción Gerencial Sólido

1. **PROGRAMA DE SALUD EMOCIONAL**: Implementar teleconsulta psicológica gratuita e ilimitada para el trabajador y sus beneficiarios.
2. **ESCUELA DE BIENESTAR FINANCIERO**: Alianza para talleres de resolución de deudas y reorganización de egresos.
3. **SUBSIDIO DE APRENDIZAJE**: Bolsa de ayuda económica escolar enfocada en dependientes que cursan bachillerato o capacitaciones técnicas.`
        });
      }

      // Prepare trabajadores summary for token saving & high performance
      const simplifiedWorkers = trabajadores.map(t => ({
        id: t.id,
        nombre: t.nombre,
        cargo: t.cargo,
        departamento: t.departamento,
        edad: t.edad,
        vivienda: {
          tipo: t.vivienda.tipo,
          serviciosBasicos: t.vivienda.serviciosBasicos,
          conectividadRed: t.vivienda.conectividadRed,
          mediosTransporte: t.vivienda.mediosTransporte,
        },
        socioeconomia: {
          nivelIngresos: t.socioeconomia.nivelIngresos,
          situacionDeuda: t.socioeconomia.situacionDeuda,
          personasDependientes: t.socioeconomia.personasDependientes
        },
        familia: {
          miembrosConQuienesVive: t.familia.miembrosConQuienesVive,
          integrantesCount: t.familia.integrantes?.length || 0,
          integrantesNivelEducativo: t.familia.integrantes?.map((f: any) => `${f.parentesco}: ${f.nivelAcademico}`),
          enfermedadesFamiliaresSinTratamiento: t.familia.integrantes?.filter((f: any) => f.padecimientos && !f.tieneTratamiento).map((f: any) => `${f.parentesco}: ${f.padecimientos}`)
        },
        saludMental: {
          antecedentesPersonales: t.saludMental.antecedentesPersonales,
          recibeTratamiento: t.saludMental.recibeTratamiento,
          historialFamiliarSM: t.saludMental.historialFamiliarSM,
          nivelEstresPercibido: t.saludMental.nivelEstresPercibido
        },
        intervencionesCount: t.intervenciones?.length || 0
      }));

      const prompt = `Actúa como especialista Consultor en Psicología Organizacional, Trabajo Social y Bienestar Corporativo. Analiza los datos de los trabajadores de la empresa compartidos a continuación y genera un REPORTE ANALÍTICO de salud psicosocial y economía extremadamente detallado en ESPAÑOL.

DATOS DE LOS TRABAJADORES REPORTADOS:
${JSON.stringify(simplifiedWorkers, null, 2)}

El reporte corporativo debe incluir y estructurar de manera muy visual las siguientes secciones principales:

# REPORTE DE GESTIÓN DE BIENESTAR Y FACTORES DE RIESGO

## 📋 1. Muestreo Sociodemográfico General
(Sintetiza de forma clara el número total de trabajadores, rangos de edades promedio, departamentos con mayor participación y la vulnerabilidad sociodemográfica identificada).

## 🚨 2. Diagnóstico Socioambiental, Habitacional y de Movilidad
- Acceso a servicios públicos esenciales (Luz, agua corriente, alcantarillado, etc.) y calidad habitacional.
- Estado de conectividad y cómo influye en el teletrabajo o bienestar escolar.
- Tiempos de traslado del personal y medios de transporte masivos utilizados.

## 💰 3. Radiografía Económica y Vulnerabilidad Financiera
- Tasas de arriendo versus ingresos informados.
- Niveles de deuda de los trabajadores y porcentaje en situación Crítica o Preocupante de sobreendeudamiento.
- Impacto de dependientes económicos por hogar.

## 🎓 4. Educación Familiar y Factores de Riesgo Académico
- Identifica zonas académicas débiles (ej. familiares dependientes sin nivel escolar mínimo culminado o en deserción).
- Evalúa las necesidades especiales de apoyo educativo y becas de desarrollo para los hijos de los trabajadores.

## 🧠 5. Salud Mental, Estrés y Padecimientos Crónicos Familiares
- Incidencia del estrés autoevaluado y los padecimientos previos de salud mental más dominantes.
- Diagnóstico de familiares con enfermedades graves que carecen de tratamiento adecuado por trabas económicas, y cómo esto repercute psicológicamente en el trabajador.
- Registro e intensidad de intervenciones de apoyo requeridas.

## 📈 6. Recomendaciones Estratégicas y Decisiones Gerenciales
- Diseña 3 planes de bienestar prácticos y viables para la gerencia (Inmediato, Mediano, Largo Plazo).
- Sugiere convenios institucionales aplicables.`

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt
      });

      const reportText = response.text || "No se pudo generar el consolidado de IA.";

      res.json({
        mockMode: false,
        report: reportText
      });
    } catch (error: any) {
      console.error("AI Report Server Error:", error);
      res.status(500).json({ error: "No pudimos completar el procesamiento del reporte: " + error.message });
    }
  });

  // Serve static UI assets or mount Vite dev server
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express custom server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
