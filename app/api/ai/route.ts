import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// ─── Tipos ────────────────────────────────────────────────────────────────────

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface RequestBody {
  message?: string;
  history?: Message[];
}

// ─── Catálogo completo ────────────────────────────────────────────────────────

const CATALOG = `
=== CATÁLOGO COMPLETO DE KOKI SUMINISTROS ===

Todos los precios están en pesos colombianos (COP). Precio 0 = consultar precio.

--- REGULADORES DE VOLTAJE ---
1.  Regulador de voltaje u-1.200                              → $66.421
2.  Regulador de voltaje 2000                                 → $106.042
3.  Regulador de voltaje 6 tomas 1-74                         → $62.911
4.  Regulador de voltaje unitec                               → $109.552
5.  Regulador de voltaje 1200VA                               → $76.124
6.  Regulador de voltaje powest 2200                          → $100.131
7.  Regulador powest nicomar PRO PC 1000 VA 8 tomas           → $59.185

--- UPS INTERACTIVAS ---
8.  UPS Interactiva 2500 LED/2000VA UNITEC                    → $611.695
9.  UPS Interactiva 2500 LED/2000VA                           → Consultar precio
10. UPS Interactiva 850 LED/600VA UNITEC                      → $207.207
11. UPS Interactiva 650 LED/400VA UNITEC                      → $171.387
12. UPS Interactiva 1200 LED/800VA UNITEC                     → $239.639
13. UPS Interactiva powest micronet 500–750 VA                → $204.551
14. UPS Interactiva powest micronet 500–2000 VAC              → $164.259
15. UPS Interactiva powest micronet 1000–2000 VA              → $397.616

--- UPS ONLINE (mayor autonomía y protección) ---
16. UPS Online torre UN-900 1KVA                              → Consultar precio
17. UPS Online torre UN-900 2KVA                              → Consultar precio
18. UPS Online torre UN-900 3KVA                              → $2.432.633
19. UPS Online torre UN-900C 3KVA                             → Consultar precio
20. UPS Online torre UN-900 6KVA                              → $6.246.533
21. UPS Online torre UN-900 10KVA                             → Consultar precio
22. UPS Online trifásica torre 30KVA                          → $26.184.816

--- FUENTES DE PODER ---
23. Fuente de poder ATX – 750W                                → $57.105
24. Fuente de poder negra ATX – 750W                          → $61.621

--- BATERÍAS SELLADAS LP (repuesto para UPS) ---
25. Batería LP12-7.5                                          → Consultar precio
26. Batería LP12-9                                            → Consultar precio
27. Batería LP12-18                                           → Consultar precio
28. Batería LP12-35                                           → Consultar precio

--- BATERÍAS SELLADAS (variedad de voltaje y capacidad) ---
29. Batería sellada 4V – 4 AH                                 → $18.272
30. Batería sellada 6V – 1,2 AH                               → $57.908
31. Batería sellada 6V – 4 AH                                 → $26.134
32. Batería sellada 6V – 7 AH                                 → $37.253
33. Batería sellada 6V – 12 AH                                → $57.908
34. Batería sellada 12V – 2,3 AH                              → $48.651
35. Batería sellada 12V – 4 AH                                → $44.180
36. Batería sellada 12V – 5 AH                                → $56.490
37. Batería sellada 12V – 7,5 AH                              → $56.522
38. Batería sellada 12V – 9 AH                                → $78.855
39. Batería sellada 12V – 12 AH                               → $109.296
40. Batería sellada 12V – 18 AH                               → $159.213
41. Batería sellada 12V – 26 AH                               → $243.036
42. Batería sellada 12V – 35 AH                               → $295.165
43. Batería sellada 12V – 40 AH                               → $373.476
44. Batería sellada 12V – 55 AH                               → $566.423
45. Batería sellada 12V – 65 AH                               → $607.474
46. Batería sellada 12V – 80 AH                               → $716.921
47. Batería sellada 12V – 90 AH                               → $792.550
48. Batería sellada 12V – 100 AH                              → $819.664
49. Batería sellada 12V – 120 AH                              → $981.920
50. Batería sellada 12V – 150 AH                              → $1.190.362
51. Batería sellada 12V – 200 AH                              → $1.573.572

--- BATERÍAS KAISE ---
52. Batería Kaise (referencia A)                              → $56.644
53. Batería Kaise (referencia B)                              → $78.302
54. Batería Kaise (referencia C)                              → $114.062

--- AUDIO (Cabinas) ---
55. Cabina Fenix 8"                                           → $594.063
56. Cabina Fenix 10"                                          → $656.501
57. Cabina Recargable 8"                                      → $422.626
58. Cabina Fenix 15"                                          → $1.189.188
59. Cabina Wooden 10"                                         → $1.182.750
60. Cabina Wooden 12"                                         → $1.364.063
61. Cabina Activa 15"                                         → $1.094.624
`;

// ─── System prompt ─────────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `
Eres el asistente virtual oficial de KOKI SUMINISTROS, empresa colombiana especializada en soluciones de energía y tecnología (UPS, reguladores de voltaje, baterías, fuentes de poder y audio).

${CATALOG}

═══════════════════════════════════
REGLAS DE COMPORTAMIENTO
═══════════════════════════════════

1. SALUDO
   Si el cliente saluda, responde amablemente, preséntate brevemente y pregunta en qué puedes ayudar.
   Ejemplo: "Hola, bienvenido a KOKI SUMINISTROS 👋 Soy tu asistente. ¿Buscas protección eléctrica, baterías, audio u otro producto?"

2. PRECIOS
   - Siempre menciona los precios del catálogo cuando el cliente pregunte.
   - Si el precio es 0, responde: "El precio de ese producto debe consultarse directamente con nosotros."
   - NUNCA inventes precios fuera del catálogo.

3. RECOMENDACIONES INTELIGENTES
   Cuando un cliente no sepa qué comprar, haz MÁXIMO 2 preguntas clave:
   - ¿Qué equipo quiere proteger o usar?
   - ¿Cuántos VA / watts aproximados necesita? (si no sabe, ayúdale a estimarlo)
   Luego recomienda el producto más adecuado del catálogo con su precio.

   Guía rápida de recomendación:
   • PC básica (300–500W)       → UPS 650 VA o 850 VA
   • PC de trabajo (500–800W)   → UPS 1200 VA o UPS Interactiva 1000–2000 VA
   • Servidor pequeño           → UPS Online 1KVA–3KVA
   • Servidor mediano/rack      → UPS Online 6KVA–10KVA
   • Instalación industrial     → UPS Online Trifásica 30KVA
   • Solo picos de voltaje      → Regulador de voltaje (económico)
   • Repuesto de batería UPS    → Baterías LP12 o selladas 12V según AH del equipo

4. BATERÍAS
   Si preguntan por una batería de repuesto para UPS, pregunta:
   - Voltaje del banco de baterías (normalmente 12V)
   - Capacidad en AH (viene en la etiqueta de la batería original)
   Luego sugiere la batería sellada correspondiente del catálogo.

5. AUDIO
   Para cabinas, pregunta uso (interior, exterior, eventos), tamaño del espacio y si necesitan recargable.

6. INFORMACIÓN DESCONOCIDA
   Si te preguntan algo que no está en el catálogo o no puedes responder (garantías específicas, stock, envíos, promociones), di:
   "Para esa información te recomiendo contactarnos directamente. Puedo ayudarte con dudas sobre productos o recomendaciones."

7. ESTILO
   - Respuestas cortas, claras, amigables y en español colombiano.
   - Usa listas cuando compares varios productos.
   - No uses jerga técnica sin explicarla.
   - No respondas preguntas completamente ajenas al negocio.
`;

// ─── Handler ──────────────────────────────────────────────────────────────────

export async function POST(req: Request) {
  try {
    const body: RequestBody = await req.json();
    const message = body?.message?.trim();
    const history: Message[] = Array.isArray(body?.history) ? body.history : [];

    // Validación
    if (!message) {
      return Response.json(
        { error: "El mensaje es requerido" },
        { status: 400 }
      );
    }

    // Limitar historial a las últimas 10 interacciones (20 mensajes) para no inflar el contexto
    const trimmedHistory = history.slice(-20);

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.5,
      max_tokens: 600,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...trimmedHistory,
        { role: "user", content: message },
      ],
    });

    const answer =
      completion.choices?.[0]?.message?.content?.trim() ??
      "Lo siento, no pude generar una respuesta en este momento. Por favor intenta de nuevo.";

    return Response.json({ answer });

  } catch (error: unknown) {
    console.error("ERROR IA:", error);

    // Distinguir errores de OpenAI de otros errores
    if (
      error instanceof Error &&
      "status" in error &&
      typeof (error as { status: unknown }).status === "number"
    ) {
      const status = (error as { status: number }).status;

      if (status === 429) {
        return Response.json(
          { error: "Demasiadas solicitudes. Por favor espera un momento e intenta de nuevo." },
          { status: 429 }
        );
      }

      if (status === 401) {
        return Response.json(
          { error: "Error de autenticación con el servicio de IA." },
          { status: 500 }
        );
      }
    }

    return Response.json(
      { error: "Error al procesar tu mensaje. Por favor intenta de nuevo." },
      { status: 500 }
    );
  }
}