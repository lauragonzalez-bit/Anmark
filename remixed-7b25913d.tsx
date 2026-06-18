import { useState } from "react";

const BLACK      = "#000000";
const GRAY_900   = "#111111";
const GRAY_800   = "#1C1C1C";
const GRAY_700   = "#2E2E2E";
const DARKGRAY   = "#A9A9A9";
const GAINSBORO  = "#DCDCDC";
const DARKRED    = "#8B0000";
const MAROON     = "#800000";
const MAROON_L   = "#A52020";
const RED_MUTED  = "#C04040";
const WHITE      = "#F8F8F8";
const GREEN      = "#1E4D2E";
const GREEN_L    = "#2E7A46";
const AMBER      = "#5C4000";
const AMBER_L    = "#8B6200";

const topics = [
  {
    id: "ucrania",
    icon: "🛡️",
    label: "Ucrania",
    color: DARKRED,
    verdict: "Acuerdo sólido",
    verdictColor: GREEN,
    summary: "El G7 logró lo que Macron llamó una 'resincronización' con Kiev. Se aprobó más armamento —defensa antiaérea y misiles de largo alcance—, nuevas sanciones al sector energético ruso y Trump asumió una postura más dura hacia el Kremlin.",
    quote: { text: "No hay una voluntad verdadera de parte de Rusia para hablar de paz.", author: "Emmanuel Macron" },
    keyPoints: ["Mayor suministro militar a Kiev", "Sanciones reforzadas al sector energético ruso", "Trump endurece postura vs. Moscú"],
  },
  {
    id: "iran",
    icon: "⚡",
    label: "Irán & Petróleo",
    color: MAROON,
    verdict: "Incierto",
    verdictColor: AMBER,
    summary: "El gran tema que eclipsó la cumbre. Trump presentó un memorando con Irán para reabrir el Estrecho de Ormuz, calificado como 'oportunidad histórica' por el G7. Contempla exportación iraní de petróleo a cambio de frenar el programa nuclear. Firma prevista el 20-jun en Ginebra.",
    quote: { text: "Si no me gusta, volveremos a lanzar bombas justo en medio de la cabeza.", author: "Trump, sobre el acuerdo con Irán" },
    keyPoints: ["Reapertura del Estrecho de Ormuz", "Irán retoma exportación de petróleo", "Firma formal: 20 jun, Ginebra", "Mecanismo AIE para crisis energéticas"],
  },
  {
    id: "minerales",
    icon: "⛏️",
    label: "Minerales Críticos",
    color: GRAY_700,
    verdict: "Meta concreta",
    verdictColor: GREEN,
    summary: "El G7 fijó reducir la dependencia de China en minerales estratégicos a menos del 60% para 2030, con objetivo del 50% 'lo antes posible'. Incluye tierras raras e imanes permanentes. Red de vigilancia lanzará en noviembre 2026.",
    quote: { text: "Ningún proveedor debe concentrar más del 60% del suministro de tierras raras antes de 2030.", author: "Declaración conjunta G7" },
    keyPoints: ["Meta: <60% dependencia de China en 2030", "Objetivo final: 50%", "Red portuaria antimonopolio: nov 2026", "Respaldado por Australia"],
  },
  {
    id: "ia",
    icon: "🤖",
    label: "IA & Digital",
    color: MAROON_L,
    verdict: "En construcción",
    verdictColor: AMBER,
    summary: "Sesión con CEOs de IA (incluido Dario Amodei de Anthropic). Foco en regulación para evitar que modelos caigan en manos de regímenes autoritarios y en protección de menores en redes. La UE y EE.UU. buscan ser 'socios sólidos en IA'.",
    quote: { text: "Estados Unidos y la UE deben ser socios sólidos en materia de IA.", author: "Ursula von der Leyen" },
    keyPoints: ["Almuerzo con CEOs de IA globales", "Protección de menores en redes sociales", "Regulación sin bloquear cooperación", "Anthropic suspendió su modelo más potente por orden de EE.UU."],
  },
  {
    id: "narco",
    icon: "🚢",
    label: "Narcotráfico",
    color: DARKRED,
    verdict: "Compromisos formales",
    verdictColor: GREEN,
    summary: "Se anunció el lanzamiento de una 'red portuaria' para noviembre 2026 orientada a bloquear rutas de tráfico de drogas en los principales puertos del G7. También se reafirmó la lucha contra trata de personas y migración ilícita.",
    quote: { text: "Las drogas pasan por México. Ahora vamos a centrarnos en la tierra.", author: "Donald Trump" },
    keyPoints: ["Red portuaria antinarcóticos: nov 2026", "Foco en seguridad portuaria", "Cooperación contra trata de personas", "Trump amenaza intervención terrestre en México"],
  },
  {
    id: "economia",
    icon: "📊",
    label: "Economía Global",
    color: GRAY_700,
    verdict: "Declaraciones generales",
    verdictColor: DARKGRAY,
    summary: "El G7 expresó preocupación por exceso de capacidad productiva china, desequilibrios comerciales y volatilidad financiera. Se reafirmaron compromisos cambiarios y la importancia de la libertad de navegación marítima.",
    quote: { text: "Los desequilibrios entre ahorro e inversión y ciertas políticas industriales generan tensiones que amenazan la estabilidad.", author: "Declaración conjunta G7" },
    keyPoints: ["Crítica implícita a prácticas económicas de China", "Reafirmación de compromisos cambiarios", "Libertad de navegación marítima", "PIB del G7 cayó del 62% al 44% global"],
  },
];

const controversies = [
  { icon: "👑", quote: '"Soy el jefe."', context: "Al llegar tarde e interrumpir la sesión final con todos los líderes ya sentados.", label: "El jefe" },
  { icon: "🇮🇱", quote: '"Sin mí, Israel no existiría."', context: "Declaración ante líderes del G7, ampliamente criticada por analistas internacionales.", label: "Israel" },
  { icon: "💣", quote: '"Si no me gusta, volveremos a lanzar bombas."', context: "Sobre el acuerdo con Irán, condicionando la paz a su aprobación personal.", label: "Irán" },
  { icon: "📜", quote: '"Obtenido bajo el firme liderazgo del presidente Donald Trump."', context: "Frase en el comunicado multilateral sobre Irán, inusual en diplomacia formal.", label: "El comunicado" },
  { icon: "🏰", quote: '"Versalles no es pan de oro. Es oro de verdad."', context: "Al aceptar la invitación de Macron a cenar en Versalles.", label: "Versalles" },
];

const mexicoData = [
  { label: "Cárteles controlan México", type: "negativo", detail: 'Trump afirmó que "México perdió el control del país, los cárteles gobiernan México, es triste", frente a todos los líderes del G7. — El Financiero / EFE y AP, 17 jun.' },
  { label: '"Una mujer asustada"', type: "negativo", detail: 'Así describió Trump a la Presidenta Sheinbaum: "es una muy buena mujer, pero muy asustada".' },
  { label: "Amenaza intervención terrestre", type: "negativo", detail: 'Trump prometió centrar el operativo antinarcóticos "en la tierra", cruzando la frontera.' },
  { label: "T-MEC en revisión formal", type: "neutro", detail: "Revisión oficial inicia el 1 de julio 2026. Tercera ronda México-EE.UU.: 20 de julio." },
  { label: "Ebrard: T-MEC no está en riesgo", type: "positivo", detail: '"Si Trump hubiera resuelto ya no estar con el tratado, ya lo sabríamos", dijo el secretario de Economía.' },
  { label: "Carney & Trump: micrófono abierto", type: "neutro", detail: 'Carney intentó convencer a Trump de su acuerdo con China sobre autos eléctricos (49k/año, 6.1% arancel). "Pensé que eso te gustaría."' },
];

export default function G7Dashboard() {
  const [activeTopic, setActiveTopic] = useState(topics[0]);

  return (
    <div style={{ background: GAINSBORO, minHeight: "100vh", fontFamily: "'Segoe UI', system-ui, sans-serif", color: BLACK }}>
      {/* HEADER */}
      <div style={{ background: `linear-gradient(135deg, ${DARKRED} 0%, ${MAROON} 100%)`, borderBottom: `3px solid ${BLACK}`, padding: "28px 32px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
          <div>
            <div style={{ fontSize: 32, fontWeight: 900, letterSpacing: -1, lineHeight: 1.05, color: WHITE }}>Cumbre del G7</div>
            <div style={{ fontSize: 18, fontWeight: 400, color: GAINSBORO, marginTop: 4, letterSpacing: 0.5 }}>Évian-les-Bains, Francia &nbsp;·&nbsp; 15 – 17 de junio de 2026</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ background: `${BLACK}33`, border: `1px solid ${GAINSBORO}44`, borderRadius: 8, padding: "8px 14px" }}>
              <div style={{ fontSize: 10, color: GAINSBORO, letterSpacing: 2, fontWeight: 700, opacity: 0.8 }}>VEREDICTO GENERAL</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: WHITE, marginTop: 2 }}>Relativa unidad. Trump domina.</div>
            </div>
          </div>
        </div>

        {/* Asistentes pills */}
        <div style={{ marginTop: 18, display: "flex", flexWrap: "wrap", gap: 8 }}>
          {[
            { flag: "🇫🇷", name: "Macron", role: "Anfitrión" },
            { flag: "🇺🇸", name: "Trump" },
            { flag: "🇩🇪", name: "Merz" },
            { flag: "🇨🇦", name: "Carney" },
            { flag: "🇬🇧", name: "Starmer" },
            { flag: "🇮🇹", name: "Meloni" },
            { flag: "🇯🇵", name: "Takaichi" },
            { flag: "🇪🇺", name: "UE" },
            { flag: "🇺🇦", name: "Zelenski", role: "Invitado" },
            { flag: "🇧🇷", name: "Lula", role: "Invitado" },
            { flag: "🇮🇳", name: "Modi", role: "Invitado" },
          ].map(p => (
            <div key={p.name} style={{ background: `${BLACK}33`, border: `1px solid ${GAINSBORO}44`, borderRadius: 20, padding: "4px 10px", fontSize: 12, display: "flex", alignItems: "center", gap: 5 }}>
              <span>{p.flag}</span>
              <span style={{ color: WHITE, fontWeight: 600 }}>{p.name}</span>
              {p.role && <span style={{ color: GAINSBORO, fontSize: 10, opacity: 0.8 }}>· {p.role}</span>}
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "24px 32px", maxWidth: 1100, margin: "0 auto" }}>

        {/* TEMAS */}
        <div style={{ marginBottom: 32 }}>
          <SectionTitle>Temas Clave</SectionTitle>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
            {topics.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTopic(t)}
                style={{
                  background: activeTopic.id === t.id ? DARKRED : WHITE,
                  border: `1px solid ${activeTopic.id === t.id ? MAROON : DARKGRAY}`,
                  borderRadius: 8, padding: "7px 14px", cursor: "pointer",
                  color: activeTopic.id === t.id ? WHITE : GRAY_800,
                  fontSize: 13, fontWeight: activeTopic.id === t.id ? 700 : 400,
                  display: "flex", alignItems: "center", gap: 6, transition: "all 0.15s",
                }}
              >
                <span>{t.icon}</span> {t.label}
              </button>
            ))}
          </div>

          {/* Detalle */}
          <div style={{ background: WHITE, border: `1px solid ${DARKGRAY}`, borderRadius: 12, padding: 24, borderLeft: `4px solid ${DARKRED}`, boxShadow: "0 1px 4px rgba(0,0,0,0.10)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: BLACK }}>{activeTopic.icon} {activeTopic.label}</div>
              <span style={{
                background: activeTopic.verdictColor === GREEN ? "#D4EDD9" : activeTopic.verdictColor === DARKGRAY ? GAINSBORO : "#FFF0CC",
                border: `1px solid ${activeTopic.verdictColor === GREEN ? GREEN_L : activeTopic.verdictColor === DARKGRAY ? DARKGRAY : AMBER_L}`,
                color: activeTopic.verdictColor === GREEN ? GREEN : activeTopic.verdictColor === DARKGRAY ? GRAY_700 : AMBER,
                fontSize: 12, fontWeight: 700, padding: "3px 10px", borderRadius: 20,
              }}>
                {activeTopic.verdict}
              </span>
            </div>
            <p style={{ color: GRAY_800, fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>{activeTopic.summary}</p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: 200 }}>
                <div style={{ fontSize: 11, color: DARKRED, fontWeight: 700, letterSpacing: 2, marginBottom: 8 }}>PUNTOS CLAVE</div>
                {activeTopic.keyPoints.map((kp, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6, fontSize: 13, color: GRAY_800 }}>
                    <span style={{ color: DARKRED, fontWeight: 700, minWidth: 14 }}>→</span> {kp}
                  </div>
                ))}
              </div>
              <div style={{ background: GAINSBORO, border: `1px solid ${DARKGRAY}`, borderRadius: 8, padding: "12px 16px", flex: 1, minWidth: 220 }}>
                <div style={{ fontSize: 12, color: GRAY_700, fontStyle: "italic", lineHeight: 1.6, marginBottom: 6 }}>"{activeTopic.quote.text}"</div>
                <div style={{ fontSize: 11, color: DARKRED, fontWeight: 600 }}>— {activeTopic.quote.author}</div>
              </div>
            </div>
          </div>
        </div>

        {/* CONTROVERSIAS */}
        <div style={{ marginBottom: 32 }}>
          <SectionTitle>🔥 Los 5 Momentos Más Controversiales</SectionTitle>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
            {controversies.map((c, i) => (
              <div key={i} style={{ background: WHITE, border: `1px solid ${DARKGRAY}`, borderRadius: 10, padding: 16, boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}>
                <div style={{ fontSize: 22, marginBottom: 8 }}>{c.icon}</div>
                <div style={{ fontSize: 12, color: DARKRED, fontWeight: 700, marginBottom: 6 }}>#{i + 1} · {c.label}</div>
                <div style={{ fontSize: 13, fontStyle: "italic", color: BLACK, lineHeight: 1.5, marginBottom: 8 }}>{c.quote}</div>
                <div style={{ fontSize: 11, color: DARKGRAY, lineHeight: 1.5 }}>{c.context}</div>
              </div>
            ))}
          </div>
        </div>

        {/* MÉXICO */}
        <div style={{ marginBottom: 32 }}>
          <SectionTitle>🇲🇽 México & T-MEC — Lo que se dijo</SectionTitle>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 12 }}>
            {mexicoData.map((m, i) => {
              const colors = {
                negativo: { bg: "#F5E0E0", border: `${DARKRED}55`, dot: DARKRED },
                neutro:   { bg: "#EFEFEF",  border: `${DARKGRAY}88`, dot: DARKGRAY },
                positivo: { bg: "#DCF0E4",  border: `${GREEN_L}88`, dot: GREEN },
              };
              const c = colors[m.type];
              return (
                <div key={i} style={{ background: c.bg, border: `1px solid ${c.border}`, borderRadius: 10, padding: 16, display: "flex", gap: 12 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: c.dot, marginTop: 5, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: BLACK, marginBottom: 4 }}>{m.label}</div>
                    <div style={{ fontSize: 12, color: GRAY_700, lineHeight: 1.6 }}>{m.detail}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CONCLUSIÓN */}
        <div style={{ background: WHITE, border: `1px solid ${DARKGRAY}`, borderTop: `3px solid ${DARKRED}`, borderRadius: 12, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
          <div style={{ fontSize: 11, color: DARKRED, fontWeight: 700, letterSpacing: 3, marginBottom: 16 }}>BALANCE FINAL DE LA CUMBRE</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
            {[
              { icon: "✅", label: "Qué funcionó",        text: "Apoyo unificado a Ucrania, meta concreta en minerales críticos y acuerdo sólido sobre Irán.", color: GREEN },
              { icon: "⚠️", label: "Qué sigue incierto",  text: "La durabilidad del pacto con Irán, el futuro del T-MEC en revisión y la relación EE.UU.-China.", color: AMBER },
              { icon: "🎭", label: "El protagonista real", text: "Trump dominó la agenda, el tono y los titulares. Los demás líderes gestionaron con halagos estratégicos.", color: DARKRED },
              { icon: "📅", label: "Qué viene",            text: "Firma del acuerdo EE.UU.-Irán: 20 jun. Revisión T-MEC: 1 jul. Red antinarcóticos: nov 2026.", color: GRAY_700 },
            ].map((c, i) => (
              <div key={i}>
                <div style={{ fontSize: 20, marginBottom: 6 }}>{c.icon}</div>
                <div style={{ fontSize: 12, color: c.color, fontWeight: 700, marginBottom: 4 }}>{c.label}</div>
                <div style={{ fontSize: 13, color: GRAY_800, lineHeight: 1.6 }}>{c.text}</div>
              </div>
            ))}
          </div>
        </div>

        {/* REFERENCIAS */}
        <div style={{ marginTop: 32, borderTop: `1px solid ${DARKGRAY}`, paddingTop: 20 }}>
          <div style={{ fontSize: 11, color: DARKRED, fontWeight: 700, letterSpacing: 3, marginBottom: 14 }}>FUENTES CONSULTADAS — NOTAS PÚBLICAS DE PRENSA</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 8 }}>
            {[
              { medio: "El Financiero", autor: "EFE y AP", titulo: "Trump insiste que cárteles gobiernan a México en discurso del G7: 'Es triste'", fecha: "17 jun 2026", url: "https://www.elfinanciero.com.mx/mundo/2026/06/17/trump-insiste-que-carteles-gobiernan-a-mexico-en-discurso-del-g7-es-triste/" },
              { medio: "El Informador", autor: "Jaime Barrera", titulo: "Trump vs. Sheinbaum desde el G7", fecha: "18 jun 2026", url: "https://www.informador.mx/ideas/trump-vs.-sheinbaum-desde-el-g7-20260618-0036.html" },
              { medio: "La Jornada", autor: "Reuters", titulo: "G7 busca reducir su dependencia de China en minerales estratégicos para 2030", fecha: "17 jun 2026", url: "https://www.jornada.com.mx/noticia/2026/06/17/economia/g7-busca-reducir-su-dependencia-de-china-en-minerales-estrategicos-para-2030" },
              { medio: "Infobae", autor: "Redacción", titulo: "Ucrania podrá fabricar bajo licencia misiles de EE.UU. y del G7 para atacar en profundidad territorio ruso", fecha: "17 jun 2026", url: "https://www.infobae.com/america/mundo/2026/06/17/ucrania-podra-fabricar-bajo-licencia-misiles-de-eeuu-y-de-otros-paises-del-g7/" },
              { medio: "CNN en Español", autor: "Redacción", titulo: "Trump en el G7: de Versalles alpino a Irán", fecha: "17 jun 2026", url: "https://cnnespanol.cnn.com/2026/06/17/eeuu/versalles-alpino-iran-trump-g7-trax" },
              { medio: "DW Español", autor: "Redacción", titulo: "Zelenski discute resultados de cumbre del G7 con Macron y Trump", fecha: "Jun 2026", url: "https://amp.dw.com/es/zelenski-discute-resultados-de-cumbre-del-g7-con-macron-y-trump/a-77596216" },
              { medio: "NYT en Español", autor: "Redacción", titulo: "Cumbre G7: Trump, Ucrania y Rusia", fecha: "17 jun 2026", url: "https://www.nytimes.com/es/2026/06/17/espanol/mundo/cumbre-g7-trump-ucrania-rusia.html" },
              { medio: "El Economista", autor: "Redacción", titulo: "G7 ordena evaluar impacto de la inteligencia artificial en la economía mundial", fecha: "17 jun 2026", url: "https://www.eleconomista.com.mx/internacionales/g7-ordena-evaluar-impacto-inteligencia-artificial-economia-mundial-20260617-818961.html" },
              { medio: "Milenio", autor: "Arnulfo Valdivia Machuca", titulo: "G7 (columna Sala de Consejo)", fecha: "Jun 2026", url: "https://amp.milenio.com/opinion/arnulfo-valdivia-machuca/sala-de-consejo/g7" },
              { medio: "Revista Fortuna", autor: "Redacción", titulo: "Desde el G7, Trump define sus enemigos: ataca a Sheinbaum y luego a Lula", fecha: "18 jun 2026", url: "https://revistafortuna.com.mx/2026/06/18/desde-el-g7-trump-define-sus-enemigos-ataca-a-sheinbaum-y-luego-a-lula/" },
              { medio: "Semana", autor: "Redacción", titulo: "La confesión de Lula da Silva en el G7 por micrófono abierto que desata polémica", fecha: "Jun 2026", url: "https://www.semana.com/amp/mundo/articulo/nunca-fui-de-izquierda-la-confesion-de-lula-da-silva-en-el-g7/202652/" },
              { medio: "Global News (Canadá)", autor: "Redacción", titulo: "Carney at G7 summit with US on Iran deal", fecha: "Jun 2026", url: "https://globalnews.ca/news/11909435/carney-g7-summit-us-iran/" },
            ].map((r, i) => (
              <a key={i} href={r.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", display: "block" }}>
                <div style={{ background: WHITE, border: `1px solid ${DARKGRAY}`, borderRadius: 8, padding: "10px 13px", display: "flex", gap: 10, alignItems: "flex-start", transition: "border-color 0.15s" }}>
                  <div style={{ minWidth: 6, height: 6, borderRadius: "50%", background: DARKRED, marginTop: 5, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 11, color: DARKRED, fontWeight: 700, marginBottom: 2 }}>{r.medio} {r.autor !== "Redacción" && <span style={{ color: GRAY_700 }}>· {r.autor}</span>}</div>
                    <div style={{ fontSize: 12, color: BLACK, lineHeight: 1.4, marginBottom: 2 }}>{r.titulo}</div>
                    <div style={{ fontSize: 10, color: DARKGRAY }}>{r.fecha}</div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 24, fontSize: 11, color: DARKGRAY }}>
          Análisis ejecutivo · G7 Évian 2026 · 18 de junio de 2026
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2, color: DARKRED, marginBottom: 14, display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(to right, ${DARKRED}99, transparent)` }} />
      {children}
      <div style={{ flex: 3, height: 1, background: `linear-gradient(to left, ${DARKRED}33, ${DARKRED}99)` }} />
    </div>
  );
}
