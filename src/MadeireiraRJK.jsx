import { useState, useEffect, useRef } from "react";

const PHONE_WHATSAPP = "5551995686936";
const PHONE_WHATSAPP_DISPLAY = "(51) 99568-6936";
const PHONE_FIXED_1 = "(51) 3546-1067";
const PHONE_FIXED_2 = "(51) 3546-1555";
const ADDRESS = "Av. João Correa, 1717 - Centro, Três Coroas/RS";
const INSTAGRAM = "https://www.instagram.com/madeireirarjk/";
const FOUNDED = 1994;
const YEARS = new Date().getFullYear() - FOUNDED;

/* ── brand tokens ──
   Warm charcoal base with timber tones + amber signal.
   Moves away from flat near-black: layered warm browns give depth. */
const C = {
  ink: "#14110e",        // warm near-black (base)
  panel: "#1c1813",      // raised panel
  card: "#241f18",       // card surface
  cardHi: "#2c261d",     // hovered card
  line: "#352e24",       // hairline
  lineHi: "#473d2f",     // brighter hairline
  amber: "#f0a323",      // signal / primary accent
  amberSoft: "#f7be5c",
  amberDeep: "#c9831a",
  timber: "#b9763f",     // secondary warm accent (wood)
  cream: "#f4ede1",      // primary text
  sand: "#b8ac98",       // muted text
  taupe: "#7d7263",      // dim text
};

const categories = [
  { num: "01", title: "Madeiras", desc: "Tábuas, caibros, forros, decks e madeiras para construção e acabamento. Nossa origem desde 1994." },
  { num: "02", title: "Alvenaria & Estrutura", desc: "Cimento, areia, brita, tijolo, ferro e telhas para erguer sua obra do zero." },
  { num: "03", title: "Hidráulica", desc: "Tubos, conexões, registros e caixas d'água. Linha completa para toda a instalação." },
  { num: "04", title: "Elétrica", desc: "Fios, cabos, disjuntores, tomadas e tudo para a parte elétrica com segurança." },
  { num: "05", title: "Tintas & Vernizes", desc: "Tintas, vernizes, massa corrida e acessórios para um acabamento impecável." },
  { num: "06", title: "Ferragens & Ferramentas", desc: "Parafusos, fechaduras, dobradiças e ferramentas manuais e elétricas." },
  { num: "07", title: "Revestimentos", desc: "Pisos, azulejos e porcelanatos para dar o acabamento final em cada ambiente." },
  { num: "08", title: "Iluminação", desc: "Luminárias, lâmpadas LED e spots para iluminar a casa ou a obra." },
];

const hours = [
  { day: "Segunda", time: "07:00 – 11:30 · 13:00 – 18:30" },
  { day: "Terça", time: "07:00 – 11:30 · 13:00 – 18:30" },
  { day: "Quarta", time: "07:00 – 11:30 · 13:00 – 18:30" },
  { day: "Quinta", time: "07:00 – 11:30 · 13:00 – 18:30" },
  { day: "Sexta", time: "07:00 – 11:30 · 13:00 – 18:30" },
  { day: "Sábado", time: "07:00 – 11:30 · 13:30 – 17:00" },
  { day: "Domingo", time: "Fechado", closed: true },
];

function useIsOpen() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const check = () => {
      const now = new Date();
      const day = now.getDay();
      const minutes = now.getHours() * 60 + now.getMinutes();
      const ranges = {
        1: [[420, 690], [780, 1110]],
        2: [[420, 690], [780, 1110]],
        3: [[420, 690], [780, 1110]],
        4: [[420, 690], [780, 1110]],
        5: [[420, 690], [780, 1110]],
        6: [[420, 690], [810, 1020]],
      };
      const today = ranges[day];
      if (!today) { setOpen(false); return; }
      setOpen(today.some(([s, e]) => minutes >= s && minutes <= e));
    };
    check();
    const id = setInterval(check, 60000);
    return () => clearInterval(id);
  }, []);
  return open;
}

function Logo({ size = 38, tone = "cream" }) {
  const [failed, setFailed] = useState(false);
  const stroke = tone === "cream" ? C.cream : C.ink;
  if (!failed) {
    return (
      <img
        src="/images/logo.png"
        alt="Madeireira RJK"
        style={{ height: size, width: "auto", objectFit: "contain", filter: tone === "cream" ? "brightness(0) invert(1)" : "none" }}
        onError={() => setFailed(true)}
      />
    );
  }
  return (
    <svg width={size * 1.4} height={size} viewBox="0 0 140 100" fill="none">
      <path d="M25 50 L70 22 L115 50 L115 56 L25 56 Z" stroke={stroke} strokeWidth="3.5" fill="none" />
      <text x="70" y="83" fontFamily="'Archivo', sans-serif" fontSize="32" fontWeight="900" fill={stroke} textAnchor="middle" letterSpacing="2">RJK</text>
    </svg>
  );
}

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function WhatsAppIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function WhatsAppButton({ text = "Falar no WhatsApp", small = false, variant = "primary" }) {
  const styles = variant === "primary"
    ? { background: C.amber, color: C.ink, boxShadow: `0 10px 30px -8px ${C.amber}88` }
    : { background: "transparent", color: C.cream, border: `1.5px solid ${C.lineHi}` };
  return (
    <a
      href={`https://wa.me/${PHONE_WHATSAPP}?text=${encodeURIComponent("Olá! Gostaria de fazer um orçamento.")}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`${small ? "px-5 py-2.5 text-[13px]" : "px-7 py-3.5 text-sm"} font-bold inline-flex items-center gap-2.5 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer no-underline uppercase`}
      style={{ ...styles, borderRadius: 3, fontFamily: "'Inter', sans-serif", letterSpacing: "0.06em" }}
      onMouseEnter={(e) => {
        if (variant === "primary") e.currentTarget.style.background = C.amberSoft;
        else { e.currentTarget.style.borderColor = C.amber; e.currentTarget.style.color = C.amber; }
      }}
      onMouseLeave={(e) => {
        if (variant === "primary") e.currentTarget.style.background = C.amber;
        else { e.currentTarget.style.borderColor = C.lineHi; e.currentTarget.style.color = C.cream; }
      }}
    >
      <WhatsAppIcon size={small ? 15 : 17} />
      {text}
    </a>
  );
}

function OpenStatus() {
  const open = useIsOpen();
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5"
      style={{ background: open ? `${C.amber}14` : C.card, border: `1px solid ${open ? `${C.amber}44` : C.line}`, borderRadius: 99 }}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: open ? "#5cd67e" : "#d4574e", boxShadow: open ? "0 0 8px #5cd67e" : "none", animation: open ? "pulseDot 2s infinite" : "none" }} />
      <span className="text-[11px] font-semibold uppercase tracking-[0.12em]" style={{ color: open ? C.cream : C.sand, fontFamily: "'Inter', sans-serif" }}>
        {open ? "Aberto agora" : "Fechado"}
      </span>
      <style>{`@keyframes pulseDot { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }`}</style>
    </div>
  );
}

function Eyebrow({ children }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="h-px w-8" style={{ background: C.amber }} />
      <span className="text-[11px] tracking-[0.32em] uppercase font-bold" style={{ color: C.amber, fontFamily: "'Inter', sans-serif" }}>
        {children}
      </span>
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { label: "Início", href: "#hero" },
    { label: "Produtos", href: "#produtos" },
    { label: "Sobre", href: "#sobre" },
    { label: "Contato", href: "#contato" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={scrolled ? { background: "rgba(20,17,14,0.85)", backdropFilter: "blur(20px)", borderBottom: `1px solid ${C.line}` } : { background: "transparent" }}>
      <div className="max-w-6xl mx-auto px-5 md:px-8 flex items-center justify-between h-16 md:h-20">
        <a href="#hero" className="flex items-center gap-3 no-underline">
          <Logo size={34} />
          <div className="leading-none hidden sm:block">
            <span className="block text-[15px] font-extrabold uppercase tracking-[0.08em]" style={{ color: C.cream, fontFamily: "'Inter', sans-serif" }}>
              Madeireira RJK
            </span>
            <span className="block text-[9px] tracking-[0.3em] uppercase mt-1" style={{ color: C.taupe, fontFamily: "'Inter', sans-serif" }}>
              Três Coroas · desde 1994
            </span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <a key={l.href} href={l.href}
              className="text-[13px] font-medium no-underline transition-colors duration-300 tracking-[0.08em] uppercase"
              style={{ color: C.sand, fontFamily: "'Inter', sans-serif" }}
              onMouseEnter={(e) => e.target.style.color = C.amber}
              onMouseLeave={(e) => e.target.style.color = C.sand}>
              {l.label}
            </a>
          ))}
          <WhatsAppButton text="Orçamento" small />
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2" style={{ background: "none", border: "none", color: C.cream }}>
          <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d={menuOpen ? "M6 6l14 14M6 20L20 6" : "M4 7h18M4 13h18M4 19h18"} />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div style={{ background: "rgba(20,17,14,0.97)", backdropFilter: "blur(20px)", borderTop: `1px solid ${C.line}` }} className="md:hidden">
          <div className="px-5 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
                className="py-3 px-3 no-underline text-base uppercase tracking-[0.08em] font-medium"
                style={{ color: C.cream, fontFamily: "'Inter', sans-serif" }}>
                {l.label}
              </a>
            ))}
            <div className="pt-3 pb-2"><WhatsAppButton text="Falar no WhatsApp" /></div>
          </div>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative min-h-[100vh] flex items-center overflow-hidden" style={{ background: C.ink }}>
      {/* layered warm glow — depth without the boxy grid */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{ background: `radial-gradient(120% 80% at 85% 15%, ${C.timber}1f 0%, transparent 50%), radial-gradient(90% 70% at 10% 90%, ${C.amber}14 0%, transparent 55%)` }} />
        {/* soft vertical light beam */}
        <div className="absolute right-[14%] top-0 bottom-0 w-px hidden lg:block" style={{ background: `linear-gradient(to bottom, transparent, ${C.amber}33, transparent)` }} />
        {/* oversized faded logo as texture */}
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 hidden lg:block" style={{ opacity: 0.045 }}>
          <Logo size={520} />
        </div>
        {/* bottom fade into next section */}
        <div className="absolute bottom-0 left-0 right-0 h-32" style={{ background: `linear-gradient(to bottom, transparent, ${C.panel})` }} />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 md:px-8 pt-28 pb-28 md:pt-32 w-full">
        <div className="max-w-3xl">
          <FadeIn>
            <div className="flex items-center gap-3 mb-8 flex-wrap">
              <OpenStatus />
              <span className="text-[11px] tracking-[0.3em] uppercase font-semibold px-3 py-1.5" style={{ color: C.sand, fontFamily: "'Inter', sans-serif", border: `1px solid ${C.line}`, borderRadius: 99 }}>
                {YEARS} anos em Três Coroas
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <h1 className="mb-7" style={{ fontFamily: "'Archivo', sans-serif", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 0.95 }}>
              <span className="block text-[15vw] sm:text-7xl md:text-8xl" style={{ color: C.cream }}>Do alicerce</span>
              <span className="block text-[15vw] sm:text-7xl md:text-8xl" style={{ color: "transparent", WebkitTextStroke: `1.5px ${C.timber}` }}>ao acabamento</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.16}>
            <p className="text-base md:text-lg leading-relaxed mb-10 max-w-xl" style={{ color: C.sand, fontFamily: "'Inter', sans-serif" }}>
              Há mais de três décadas, a Madeireira RJK entrega tudo o que a sua obra precisa, madeiras, materiais de construção, ferragens, tintas, hidráulica e elétrica, com o atendimento de quem conhece cada cliente pelo nome.
            </p>
          </FadeIn>

          <FadeIn delay={0.24}>
            <div className="flex flex-wrap gap-3.5">
              <WhatsAppButton text="Fazer Orçamento" />
              <a href="#produtos"
                className="px-7 py-3.5 text-sm font-bold inline-flex items-center gap-2 transition-all duration-300 no-underline cursor-pointer uppercase"
                style={{ color: C.cream, border: `1.5px solid ${C.lineHi}`, borderRadius: 3, fontFamily: "'Inter', sans-serif", letterSpacing: "0.06em" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = C.amber; e.currentTarget.style.color = C.amber; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = C.lineHi; e.currentTarget.style.color = C.cream; }}>
                Ver Produtos →
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.36}>
            <div className="flex flex-wrap items-end gap-x-12 gap-y-6 mt-16 pt-8" style={{ borderTop: `1px solid ${C.line}` }}>
              {[
                { value: `${YEARS}`, suffix: "anos", label: "de tradição em obra" },
                { value: "8", suffix: "linhas", label: "do alicerce ao acabamento" },
                { value: "3", suffix: "gerações", label: "construindo a cidade" },
              ].map((s, i) => (
                <div key={i}>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl md:text-5xl font-black" style={{ color: C.amber, fontFamily: "'Archivo', sans-serif", letterSpacing: "-0.03em" }}>{s.value}</span>
                    <span className="text-sm font-bold uppercase tracking-wide" style={{ color: C.timber, fontFamily: "'Inter', sans-serif" }}>{s.suffix}</span>
                  </div>
                  <div className="text-[11px] tracking-[0.1em] uppercase mt-1.5" style={{ color: C.taupe, fontFamily: "'Inter', sans-serif" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section id="produtos" className="py-24 md:py-32" style={{ background: C.panel }}>
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <FadeIn>
          <div className="mb-16 max-w-2xl">
            <Eyebrow>O que oferecemos</Eyebrow>
            <h2 className="text-3xl md:text-5xl uppercase leading-[0.98] mb-5" style={{ color: C.cream, fontFamily: "'Archivo', sans-serif", fontWeight: 900, letterSpacing: "-0.025em" }}>
              Tudo para sua obra,<br /><span style={{ color: C.timber }}>em um só lugar</span>
            </h2>
            <p className="text-base leading-relaxed" style={{ color: C.sand, fontFamily: "'Inter', sans-serif" }}>
              Oito linhas completas de produtos e o atendimento experiente de quem entende de obra para te ajudar a escolher certo.
            </p>
          </div>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: C.line }}>
          {categories.map((cat, i) => (
            <FadeIn key={i} delay={(i % 4) * 0.06}>
              <div className="group relative p-7 h-full transition-all duration-500 cursor-default overflow-hidden"
                style={{ background: C.card }}
                onMouseEnter={(e) => e.currentTarget.style.background = C.cardHi}
                onMouseLeave={(e) => e.currentTarget.style.background = C.card}>
                {/* amber wipe on hover */}
                <div className="absolute top-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500" style={{ background: C.amber }} />
                <span className="block text-[11px] font-bold tracking-[0.2em] mb-5" style={{ color: C.taupe, fontFamily: "'Archivo', sans-serif" }}>
                  {cat.num}
                </span>
                <h3 className="text-lg font-bold mb-2.5 uppercase tracking-wide transition-colors duration-300"
                  style={{ color: C.cream, fontFamily: "'Inter', sans-serif" }}>
                  {cat.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: C.sand, fontFamily: "'Inter', sans-serif" }}>
                  {cat.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-5 p-6 md:p-8" style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 4 }}>
            <p className="text-base text-center sm:text-left" style={{ color: C.sand, fontFamily: "'Inter', sans-serif" }}>
              Não achou o que procura? <span style={{ color: C.cream, fontWeight: 600 }}>Temos muito mais na loja.</span>
            </p>
            <div className="shrink-0"><WhatsAppButton text="Consultar Produtos" small /></div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" className="py-24 md:py-32 relative overflow-hidden" style={{ background: C.ink }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(80% 60% at 20% 30%, ${C.timber}14 0%, transparent 55%)` }} />
      <div className="relative max-w-6xl mx-auto px-5 md:px-8">
        <div className="grid md:grid-cols-2 gap-14 md:gap-20 items-center">
          <FadeIn>
            <div className="relative" style={{ aspectRatio: "1", maxWidth: 460 }}>
              {/* concentric warm frame */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center overflow-hidden"
                style={{ background: `linear-gradient(150deg, ${C.card}, ${C.panel})`, border: `1px solid ${C.lineHi}`, borderRadius: 6 }}>
                <div className="absolute top-0 left-0 right-0 h-1" style={{ background: `linear-gradient(90deg, ${C.amber}, ${C.timber})` }} />
                <div className="absolute -bottom-16 -right-16 opacity-[0.07]"><Logo size={300} /></div>
                <div className="relative px-8">
                  <div className="text-[11px] tracking-[0.35em] uppercase font-bold mb-4" style={{ color: C.amber, fontFamily: "'Inter', sans-serif" }}>Desde</div>
                  <div className="text-8xl md:text-9xl font-black leading-none mb-4" style={{ color: C.cream, fontFamily: "'Archivo', sans-serif", letterSpacing: "-0.05em" }}>1994</div>
                  <div className="h-px w-14 mx-auto mb-4" style={{ background: C.timber }} />
                  <div className="text-sm leading-relaxed" style={{ color: C.sand, fontFamily: "'Inter', sans-serif" }}>
                    Três gerações cuidando<br />das obras de Três Coroas
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <div>
              <Eyebrow>Sobre a RJK</Eyebrow>
              <h2 className="text-3xl md:text-5xl uppercase leading-[0.98] mb-6" style={{ color: C.cream, fontFamily: "'Archivo', sans-serif", fontWeight: 900, letterSpacing: "-0.025em" }}>
                Tradição que<br /><span style={{ color: C.timber }}>sustenta sua obra</span>
              </h2>
              <p className="leading-relaxed mb-4 text-base" style={{ color: C.sand, fontFamily: "'Inter', sans-serif" }}>
                A Madeireira RJK abriu as portas em 1994 e cresceu junto com a cidade. Em mais de três décadas, ajudamos a erguer casas, reformas e comércios, peça por peça, obra por obra.
              </p>
              <p className="leading-relaxed mb-9 text-base" style={{ color: C.sand, fontFamily: "'Inter', sans-serif" }}>
                Hoje somos uma loja completa de materiais de construção, do alicerce ao acabamento, com o atendimento próximo de quem conhece o cliente pelo nome e indica a melhor escolha para cada projeto.
              </p>

              <div className="grid grid-cols-2 gap-px mb-9" style={{ background: C.line, border: `1px solid ${C.line}`, borderRadius: 4, overflow: "hidden" }}>
                {[
                  { k: `+${YEARS}`, v: "anos de mercado" },
                  { k: "1994", v: "ano de fundação" },
                  { k: "8", v: "linhas de produto" },
                  { k: "100%", v: "atendimento local" },
                ].map((item, i) => (
                  <div key={i} className="p-5" style={{ background: C.card }}>
                    <div className="text-2xl font-black mb-1" style={{ color: C.amber, fontFamily: "'Archivo', sans-serif" }}>{item.k}</div>
                    <div className="text-[11px] tracking-[0.08em] uppercase" style={{ color: C.taupe, fontFamily: "'Inter', sans-serif" }}>{item.v}</div>
                  </div>
                ))}
              </div>

              <WhatsAppButton text="Fale com a gente" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function CTABanner() {
  return (
    <section className="py-20 md:py-24 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${C.amberDeep}, ${C.amber})` }}>
      <div className="absolute inset-0 pointer-events-none opacity-90" style={{ background: `radial-gradient(70% 120% at 80% 0%, ${C.amberSoft}66 0%, transparent 50%)` }} />
      <div className="relative max-w-4xl mx-auto px-5 md:px-8 text-center">
        <FadeIn>
          <h2 className="text-3xl md:text-5xl uppercase leading-[0.98] mb-5" style={{ color: C.ink, fontFamily: "'Archivo', sans-serif", fontWeight: 900, letterSpacing: "-0.025em" }}>
            Sua obra começa com<br />um bom material
          </h2>
          <p className="text-base md:text-lg mb-10 max-w-xl mx-auto" style={{ color: "#3a2a0e", fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
            Faça seu orçamento pelo WhatsApp. Resposta rápida, direto com a nossa equipe.
          </p>
          <a href={`https://wa.me/${PHONE_WHATSAPP}?text=${encodeURIComponent("Olá! Gostaria de fazer um orçamento.")}`}
            target="_blank" rel="noopener noreferrer"
            className="px-9 py-4 text-sm font-black uppercase inline-flex items-center gap-2.5 transition-all duration-300 hover:scale-[1.03] no-underline cursor-pointer"
            style={{ background: C.ink, color: C.cream, borderRadius: 3, fontFamily: "'Inter', sans-serif", letterSpacing: "0.06em", boxShadow: "0 12px 40px -10px rgba(0,0,0,0.5)" }}>
            <WhatsAppIcon size={19} /> Chamar no WhatsApp
          </a>
        </FadeIn>
      </div>
    </section>
  );
}

function Contact() {
  const today = new Date().getDay();
  const todayIdx = today === 0 ? 6 : today - 1;

  return (
    <section id="contato" className="py-24 md:py-32" style={{ background: C.panel }}>
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <FadeIn>
          <div className="mb-16 max-w-2xl">
            <Eyebrow>Contato</Eyebrow>
            <h2 className="text-3xl md:text-5xl uppercase leading-[0.98]" style={{ color: C.cream, fontFamily: "'Archivo', sans-serif", fontWeight: 900, letterSpacing: "-0.025em" }}>
              Venha nos visitar
            </h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-5">
          <FadeIn>
            <div className="p-7 h-full flex flex-col" style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 4 }}>
              <span className="text-[10px] tracking-[0.28em] uppercase font-bold mb-5 block" style={{ color: C.taupe, fontFamily: "'Inter', sans-serif" }}>Telefones</span>
              <div className="flex flex-col gap-3 mb-6">
                {[
                  { label: "WhatsApp", value: PHONE_WHATSAPP_DISPLAY, href: `https://wa.me/${PHONE_WHATSAPP}` },
                  { label: "Fixo", value: PHONE_FIXED_1, href: `tel:${PHONE_FIXED_1.replace(/\D/g, "")}` },
                  { label: "Fixo", value: PHONE_FIXED_2, href: `tel:${PHONE_FIXED_2.replace(/\D/g, "")}` },
                ].map((p, i) => (
                  <a key={i} href={p.href} target={p.label === "WhatsApp" ? "_blank" : undefined} rel="noopener noreferrer"
                    className="group flex items-baseline justify-between gap-2 no-underline pb-2.5" style={{ borderBottom: i < 2 ? `1px solid ${C.line}` : "none" }}>
                    <span className="text-base font-bold transition-colors" style={{ color: C.cream, fontFamily: "'Inter', sans-serif" }}
                      onMouseEnter={(e) => e.target.style.color = C.amber} onMouseLeave={(e) => e.target.style.color = C.cream}>{p.value}</span>
                    <span className="text-[10px] uppercase tracking-wider" style={{ color: C.taupe, fontFamily: "'Inter', sans-serif" }}>{p.label}</span>
                  </a>
                ))}
              </div>
              <div className="mt-auto"><WhatsAppButton text="Chamar no WhatsApp" small /></div>
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="p-7 h-full flex flex-col" style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 4 }}>
              <span className="text-[10px] tracking-[0.28em] uppercase font-bold mb-5 block" style={{ color: C.taupe, fontFamily: "'Inter', sans-serif" }}>Endereço</span>
              <p className="text-lg font-bold mb-2 leading-snug" style={{ color: C.cream, fontFamily: "'Inter', sans-serif" }}>Av. João Correa, 1717</p>
              <p className="text-sm mb-6" style={{ color: C.sand, fontFamily: "'Inter', sans-serif" }}>Centro · Três Coroas/RS<br />CEP 95660-000</p>
              <div className="mt-auto flex flex-col gap-3">
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="text-sm font-bold no-underline inline-flex items-center gap-1.5" style={{ color: C.amber, fontFamily: "'Inter', sans-serif" }}>@madeireirarjk →</a>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`} target="_blank" rel="noopener noreferrer" className="text-sm font-bold no-underline" style={{ color: C.amber, fontFamily: "'Inter', sans-serif" }}>Como chegar →</a>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.16}>
            <div className="p-7 h-full" style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 4 }}>
              <div className="flex items-center justify-between mb-5">
                <span className="text-[10px] tracking-[0.28em] uppercase font-bold" style={{ color: C.taupe, fontFamily: "'Inter', sans-serif" }}>Horários</span>
                <OpenStatus />
              </div>
              <div className="flex flex-col">
                {hours.map((h, i) => {
                  const isToday = i === todayIdx;
                  return (
                    <div key={i} className="flex justify-between items-center py-2" style={{ borderBottom: i < hours.length - 1 ? `1px solid ${C.line}` : "none" }}>
                      <span className="text-[12px] font-bold uppercase tracking-wide" style={{ color: isToday ? C.amber : C.cream, fontFamily: "'Inter', sans-serif" }}>{h.day}</span>
                      <span className="text-[11px]" style={{ color: h.closed ? C.taupe : (isToday ? C.amberSoft : C.sand), fontFamily: "'Inter', sans-serif", fontWeight: isToday ? 600 : 400 }}>{h.time}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.2}>
          <div className="mt-5 overflow-hidden" style={{ borderRadius: 4, border: `1px solid ${C.line}` }}>
            <iframe
              title="Mapa - Madeireira RJK"
              src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`}
              className="w-full"
              style={{ border: 0, height: 380, filter: "grayscale(0.45) contrast(1.05) brightness(0.82) sepia(0.12)" }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12" style={{ background: C.ink, borderTop: `1px solid ${C.line}` }}>
      <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col md:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-3">
          <Logo size={30} />
          <div className="leading-none">
            <span className="block text-sm font-extrabold uppercase tracking-[0.08em]" style={{ color: C.cream, fontFamily: "'Inter', sans-serif" }}>Madeireira RJK</span>
            <span className="block text-[9px] tracking-[0.3em] uppercase mt-1" style={{ color: C.taupe, fontFamily: "'Inter', sans-serif" }}>Desde {FOUNDED} · Três Coroas/RS</span>
          </div>
        </div>
        <p className="text-[11px] text-center md:text-right" style={{ color: C.taupe, fontFamily: "'Inter', sans-serif" }}>
          © {new Date().getFullYear()} Madeireira RJK · Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <a href={`https://wa.me/${PHONE_WHATSAPP}?text=${encodeURIComponent("Olá! Gostaria de fazer um orçamento.")}`}
      target="_blank" rel="noopener noreferrer" className="no-underline"
      style={{ position: "fixed", bottom: 24, right: 24, zIndex: 999, width: 58, height: 58, borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 24px rgba(37,211,102,0.45)", opacity: show ? 1 : 0, transform: show ? "scale(1)" : "scale(0.5)", transition: "all 0.4s ease", pointerEvents: show ? "auto" : "none", color: "white" }}>
      <WhatsAppIcon size={28} />
    </a>
  );
}

export default function MadeireiraRJK() {
  return (
    <div className="min-h-screen" style={{ background: C.ink, fontFamily: "'Inter', sans-serif" }}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;800;900&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      <Navbar />
      <Hero />
      <Products />
      <About />
      <CTABanner />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
