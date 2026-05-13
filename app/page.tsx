import Image from "next/image";

/* ─────────────────────────────────────────────────────────────
   MercadoAki — Landing
   Stack: Next.js 16 + Tailwind v4 (server component, zero JS)
   ───────────────────────────────────────────────────────────── */

const NAV = [
  { label: "Hub MercadoAki", href: "#hub" },
  { label: "Funcionalidades", href: "#features" },
  { label: "Para quem é", href: "#fit" },
  { label: "Como funciona", href: "#how" },
  { label: "Investimento", href: "#pricing" },
  { label: "Perguntas", href: "#faq" },
];

const STATS = [
  { value: "100%", label: "personalizada com a cara da sua loja" },
  { value: "Android", label: "no Google Play · iOS em breve" },
  { value: "24/7", label: "vendendo no piloto automático" },
  { value: "1:1", label: "atendimento humano, falando com você" },
];

const FEATURES: { title: string; desc: string; icon: React.ReactNode; tag?: string }[] = [
  {
    tag: "Vitrine",
    title: "Catálogo profissional em minutos",
    desc: "Fotos, preços, descontos, categorias e estoque. Tudo organizado num link que você compartilha no Instagram, status, perfil e cartão de visita.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M3 9h18M8 14h2M8 17h6" />
      </svg>
    ),
  },
  {
    tag: "Conversão",
    title: "Pedidos com checkout completo",
    desc: "Carrinho, taxa de entrega por bairro, cupons de desconto, retirada na loja, troco para dinheiro e CPF na nota. Tudo nativo.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M3 4h2l2 12h11l2-8H7" />
        <circle cx="9" cy="20" r="1.6" />
        <circle cx="17" cy="20" r="1.6" />
      </svg>
    ),
  },
  {
    tag: "Automação",
    title: "Push notification que avisa sozinho",
    desc: '"Pedido confirmado", "Saiu para entrega", "Entregue". Cada mudança de status dispara uma notificação direto no celular do cliente, pelo app. Você foca no atendimento, o sistema cuida do recado.',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 6 3 9H3c0-3 3-2 3-9z" />
        <path d="M10 21a2 2 0 0 0 4 0" />
      </svg>
    ),
  },
  {
    tag: "Pagamento",
    title: "PIX, débito e crédito integrados",
    desc: "Receba na hora, direto na sua conta. PIX automático, cartão à vista ou parcelado, tudo dentro da plataforma.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="2.5" y="6" width="19" height="12" rx="2" />
        <path d="M2.5 10h19M6 15h4" />
      </svg>
    ),
  },
  {
    tag: "Serviços",
    title: "Agendamento online",
    desc: "Para barbearia, estética, oficina, manicure, professor particular. O cliente escolhe o horário, paga sinal e recebe lembrete. Você só atende.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 9h18M8 3v4M16 3v4M8 14h2m4 0h2m-8 4h2m4 0h2" />
      </svg>
    ),
  },
  {
    tag: "Recorrência",
    title: "Assinaturas que pagam toda semana",
    desc: "Marmita, hortifruti, café, ração. Crie planos semanais ou mensais e o cliente recebe automaticamente, na recorrência combinada. Receita previsível, fluxo garantido.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M3 12a9 9 0 0 1 16-5.7M21 12a9 9 0 0 1-16 5.7" />
        <path d="M19 3v5h-5M5 21v-5h5" />
      </svg>
    ),
  },
  {
    tag: "Estoque",
    title: "Estoque com alerta automático",
    desc: "Cada venda baixa do estoque. Cada entrada registra o porquê. Alerta quando algo está acabando — antes do cliente reclamar.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M3 7l9-4 9 4-9 4-9-4z" />
        <path d="M3 7v10l9 4 9-4V7" />
      </svg>
    ),
  },
  {
    tag: "Marketing",
    title: "Cupons, mural e push",
    desc: "Crie cupons relâmpago, posta promoção no mural da loja e dispare notificação push para quem já comprou. Faturamento sob demanda.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M3 11l9-7 9 7-9 7-9-7z" />
        <path d="M8 13v4a4 4 0 0 0 8 0v-4" />
      </svg>
    ),
  },
  {
    tag: "Reputação",
    title: "Avaliações de cliente real",
    desc: "Depois de cada entrega, o cliente avalia. Estrelas que aparecem na sua vitrine e viram prova social automaticamente.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 3l2.7 6 6.3.5-4.8 4.2 1.5 6.3L12 16.8 6.3 20l1.5-6.3L3 9.5 9.3 9z" />
      </svg>
    ),
  },
  {
    tag: "Logística",
    title: "Rota otimizada para entrega",
    desc: "O sistema calcula a melhor sequência dos pedidos do dia — menos quilômetro rodado, mais entrega no mesmo turno e cliente recebendo mais rápido.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 21s-7-7-7-12a7 7 0 0 1 14 0c0 5-7 12-7 12z" />
        <circle cx="12" cy="9" r="2.4" />
        <path d="M5 18l4-3M19 18l-4-3" />
      </svg>
    ),
  },
  {
    tag: "Painel",
    title: "Tudo num painel só, no seu computador",
    desc: "Pedidos, agendamentos, estoque, faturamento, clientes e relatório de venda. O lojista enxerga tudo num lugar — e nossa equipe te ensina a usar.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="4" width="18" height="13" rx="2" />
        <path d="M3 17h18M9 21h6M12 17v4" />
        <path d="M7 13l3-3 3 2 4-5" />
      </svg>
    ),
  },
];

const STEPS = [
  {
    n: "01",
    title: "A gente conversa",
    desc: "Você nos conta como sua loja funciona, o que vende, como atende. A gente entende o jeito do seu negócio antes de propor qualquer coisa.",
  },
  {
    n: "02",
    title: "Montamos sua plataforma",
    desc: "Identidade visual, catálogo, zonas de entrega e integrações de pagamento. Tudo configurado pela nossa equipe, com a cara da sua loja.",
  },
  {
    n: "03",
    title: "Lançamos junto e treinamos você",
    desc: "Entregamos a plataforma pronta, fazemos o onboarding com você e seu time. Quando precisar de ajuste, é só chamar — atendimento direto, humano.",
  },
];

const FIT = [
  { title: "Pizzaria, lanchonete e marmitaria", desc: "Catálogo com fotos, taxa por bairro, troco e PIX automático. Pedido organizado, fila clara e cozinha no ritmo." },
  { title: "Hortifruti, padaria e mercadinho", desc: "Estoque controlado, assinatura semanal e entregas por região. Cliente fiel pedindo no automático." },
  { title: "Barbearia, salão e estética", desc: "Agendamento online com sinal pago antecipado. Acabou o cliente que marca e some." },
  { title: "Loja de roupas, cosméticos e presentes", desc: "Vitrine bonita, cupons e push para promoções relâmpago. Vende pelo Instagram com link só seu." },
  { title: "Oficina, assistência e prestador de serviço", desc: "Orçamento, agendamento e pagamento num lugar só. Mais profissional, mais cobrança." },
  { title: "Negócios que já vendem pelo WhatsApp", desc: "Mantém o WhatsApp como canal — mas agora com pedido organizado, automático e rastreável." },
];

const FAQ = [
  {
    q: "Como faço para ter o MercadoAki na minha loja?",
    a: "É bem simples: você fala com a gente (pelo formulário ou direto no WhatsApp), a gente marca uma conversa rápida para entender seu negócio e, se fizer sentido para os dois lados, montamos sua plataforma personalizada e entregamos pronta para usar.",
  },
  {
    q: "O que está incluído quando vocês montam minha plataforma?",
    a: "Identidade visual aplicada, cadastro inicial dos produtos ou serviços, configuração de zonas de entrega e taxas, integrações de pagamento e push, e treinamento com você e seu time. A gente entrega tudo pronto e funcionando, com a cara da sua loja.",
  },
  {
    q: "Funciona pra MEI ou pessoa física?",
    a: "Funciona pra ambos. A plataforma recebe pagamento por PIX e cartão direto na sua conta — basta ter chave PIX ativa.",
  },
  {
    q: "Meu cliente acessa pelo app ou pelo site?",
    a: "Pelos dois. O cliente pode baixar o app MercadoAki gratuitamente no Google Play (versão iOS chega em breve) para fazer pedidos e receber as notificações em tempo real, ou abrir direto pelo link da sua loja no navegador. O lojista escolhe como divulgar.",
  },
  {
    q: "Como o cliente fica sabendo do andamento do pedido?",
    a: "Por push notification, direto no celular. Toda vez que o pedido muda de status no painel da sua loja — confirmado, saiu para entrega, entregue — o cliente recebe um aviso instantâneo no app MercadoAki. Comunicação direta, registrada e na hora certa.",
  },
  {
    q: "E se eu vender produto e serviço ao mesmo tempo?",
    a: "Funciona. Uma plataforma pode ter catálogo de produtos para entrega e serviços para agendamento na mesma vitrine. Pizzaria, barbearia, oficina, salão — tudo cabe.",
  },
  {
    q: "Quanto custa?",
    a: "A mensalidade é de R$ 120, com plano mínimo de 12 meses. Você paga por PIX, cartão de débito ou crédito. Esse valor cobre a plataforma personalizada, hospedagem, atualizações, suporte humano e tudo que está incluído na entrega.",
  },
  {
    q: "Tem fidelidade?",
    a: "Sim. O contrato mínimo é de 12 meses. Isso garante o tempo certo para sua loja maturar na plataforma, sua equipe pegar o jeito e os clientes criarem o hábito de comprar com você pelo MercadoAki.",
  },
];

/* ─────────────────────────────────────────────────────────── */

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <ProblemSolution />
        <MarketplaceHub />
        <Features />
        <RouteOptimizer />
        <Fit />
        <PushDemo />
        <HowItWorks />
        <LojistaDashboard />
        <CustomerApp />
        <Investment />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

/* ── Header ─────────────────────────────────────────────────── */
function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <Image src="/logo.png" alt="MercadoAki" width={36} height={36} priority />
          <span className="font-extrabold tracking-tight text-lg">
            Mercado<span className="text-brand-500">Aki</span>
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-700">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-brand-600 transition">{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#cta" className="text-sm font-bold text-white bg-gradient-to-b from-brand-500 to-brand-700 px-4 py-2.5 rounded-xl shadow-lg shadow-brand-500/25 hover:brightness-110 transition">
            Quero conhecer
          </a>
        </div>
      </div>
    </header>
  );
}

/* ── Hero ───────────────────────────────────────────────────── */
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden hero-gradient">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-brand-300/30 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-32 w-[520px] h-[520px] rounded-full bg-brand-100/60 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 chip-glow text-xs font-bold text-brand-700 px-3 py-1.5 rounded-full border border-brand-100 animate-fade-up">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-brand-500 animate-ping-soft" />
              <span className="relative inline-flex rounded-full w-2 h-2 bg-brand-600" />
            </span>
            Plataforma personalizada · Atendimento humano
          </div>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] animate-fade-up delay-100">
            Sua loja inteira no
            <span className="relative inline-block ml-2">
              <span className="bg-gradient-to-r from-brand-500 via-brand-600 to-brand-900 bg-clip-text text-transparent">celular do cliente</span>
              <svg viewBox="0 0 220 12" className="absolute -bottom-2 left-0 w-full" preserveAspectRatio="none" aria-hidden>
                <path d="M2 8 C 60 2, 160 12, 218 4" fill="none" stroke="url(#g)" strokeWidth="3" strokeLinecap="round" />
                <defs>
                  <linearGradient id="g" x1="0" x2="1">
                    <stop offset="0" stopColor="#7aa6ff" />
                    <stop offset="1" stopColor="#1740b3" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            <br />
            <span className="text-ink-700">com a cara da sua loja, do jeito que você precisa.</span>
          </h1>

          <p className="mt-6 text-lg text-ink-500 max-w-xl leading-relaxed animate-fade-up delay-200">
            A gente monta uma plataforma <strong className="text-ink-700">com a cara da sua loja</strong> —
            catálogo, pedidos, push automático e pagamento PIX num link só seu. Construída do zero pra sua loja,
            entregue pronta pela nossa equipe. <strong className="text-ink-700">Conversa, encomenda, entrega.</strong>
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 animate-fade-up delay-300">
            <a href="#cta" className="group inline-flex items-center justify-center gap-2 bg-gradient-to-b from-brand-500 to-brand-700 text-white font-bold px-6 py-4 rounded-2xl shadow-xl shadow-brand-500/30 hover:shadow-brand-500/50 hover:-translate-y-0.5 transition">
              Quero falar com a equipe
              <svg className="w-4 h-4 group-hover:translate-x-1 transition" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a href="#how" className="inline-flex items-center justify-center gap-2 bg-white text-ink-700 font-semibold px-6 py-4 rounded-2xl border border-black/10 hover:border-brand-500/40 hover:text-brand-700 transition">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
              Ver como funciona
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4 text-sm text-ink-500 animate-fade-up delay-400">
            <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-brand-50 text-brand-700">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 11.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0z" />
                <path d="M8 12l3 3 5-6" />
              </svg>
            </span>
            <p className="leading-snug">
              <strong className="text-ink-700">Mensalidade clara e única.</strong>
              <br />Tudo o que sua loja precisa incluído desde o primeiro dia.
            </p>
          </div>
        </div>

        {/* Hero visual: phone + order card */}
        <div className="lg:col-span-5 relative">
          <PhoneMock />
        </div>
      </div>
    </section>
  );
}

/* ── Phone mockup ───────────────────────────────────────────── */
function PhoneMock() {
  return (
    <div className="relative mx-auto w-[300px] sm:w-[340px]">
      {/* Floating order card */}
      <div className="absolute -left-12 top-10 w-64 bg-white rounded-2xl border border-black/5 shadow-xl p-4 animate-float z-10">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-bold text-brand-700">PEDIDO #LWB-218</p>
          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">CONFIRMADO</span>
        </div>
        <p className="mt-2 text-sm font-semibold text-ink-700">Marmita Fitness — 2x</p>
        <p className="text-xs text-ink-500">Entrega · Vila Nova</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-ink-500">Total</span>
          <span className="text-base font-extrabold text-ink-700">R$ 49,80</span>
        </div>
      </div>

      {/* Floating push notification */}
      <div className="absolute -right-10 bottom-12 w-72 bg-white rounded-2xl border border-black/5 shadow-xl p-3 animate-float z-10" style={{ animationDelay: "1.5s" }}>
        <div className="flex items-start gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 6 3 9H3c0-3 3-2 3-9z" />
              <path d="M10 21a2 2 0 0 0 4 0" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-ink-700">MercadoAki</p>
              <span className="text-[10px] text-ink-500">agora</span>
            </div>
            <p className="text-[11px] font-semibold text-ink-700 mt-0.5">Pedido #LWB-218 confirmado</p>
            <p className="text-xs text-ink-500 leading-snug mt-0.5">Já estamos preparando. Avisamos quando sair pra entrega.</p>
          </div>
        </div>
      </div>

      {/* Phone frame */}
      <div className="relative mx-auto w-full aspect-[9/19] bg-gradient-to-br from-[#0a1f5c] to-[#020a2c] rounded-[2.6rem] p-3 phone-shadow">
        <div className="relative w-full h-full bg-white rounded-[2.1rem] overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#0a1f5c] rounded-b-2xl z-20" />
          {/* App content mock */}
          <div className="px-4 pt-10 pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-black text-sm">P</div>
                <div>
                  <p className="text-[11px] font-extrabold text-ink-700 leading-none">Padaria do Zé</p>
                  <p className="text-[9px] text-emerald-600 font-semibold">Aberta agora</p>
                </div>
              </div>
              <div className="w-7 h-7 rounded-lg bg-brand-50 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-brand-600" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
              </div>
            </div>

            <div className="mt-3 h-16 rounded-xl bg-gradient-to-r from-brand-500 to-brand-700 p-2.5 text-white">
              <p className="text-[10px] font-bold opacity-80">PROMO RELÂMPAGO</p>
              <p className="text-xs font-extrabold leading-tight mt-0.5">Pão francês 30% off até 12h</p>
            </div>

            <div className="mt-3 flex gap-1.5">
              {["Tudo", "Pães", "Doces", "Bebidas"].map((c, i) => (
                <span key={c} className={`text-[9px] font-bold px-2 py-1 rounded-full ${i === 0 ? "bg-ink-700 text-white" : "bg-gray-100 text-ink-500"}`}>{c}</span>
              ))}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              {[
                { n: "Pão Francês", p: "R$ 0,75",  c: "from-amber-200 to-amber-400",  img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=300&q=70" },
                { n: "Sonho Doce",  p: "R$ 4,50",  c: "from-rose-200 to-rose-400",    img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=300&q=70" },
                { n: "Café 200ml",  p: "R$ 5,00",  c: "from-stone-300 to-stone-500",  img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=300&q=70" },
                { n: "Bolo Fubá",   p: "R$ 12,00", c: "from-yellow-200 to-yellow-400", img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=300&q=70" },
              ].map((p) => (
                <div key={p.n} className="rounded-xl border border-black/5 overflow-hidden">
                  <div className={`relative aspect-square bg-gradient-to-br ${p.c}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.img} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                  </div>
                  <div className="p-1.5">
                    <p className="text-[9px] font-bold text-ink-700 truncate">{p.n}</p>
                    <p className="text-[10px] font-extrabold text-brand-700">{p.p}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom bar */}
          <div className="absolute bottom-0 inset-x-0 bg-white border-t border-black/5 px-4 py-2.5 flex items-center justify-between">
            <div>
              <p className="text-[9px] text-ink-500 font-medium">3 itens</p>
              <p className="text-xs font-extrabold text-ink-700">R$ 18,75</p>
            </div>
            <button className="text-[10px] font-bold text-white bg-gradient-to-b from-brand-500 to-brand-700 px-3 py-2 rounded-lg">
              Finalizar pedido
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Trust bar ──────────────────────────────────────────────── */
function TrustBar() {
  return (
    <section className="border-y border-black/5 bg-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-3xl md:text-4xl font-black bg-gradient-to-b from-brand-600 to-brand-900 bg-clip-text text-transparent">{s.value}</p>
            <p className="text-xs md:text-sm text-ink-500 mt-1 font-medium">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Problem / Solution ─────────────────────────────────────── */
function ProblemSolution() {
  const before = [
    "Anota pedido em caderno e perde",
    "Manda foto pelo WhatsApp uma por uma",
    "Cliente pergunta preço três vezes",
    "Esquece de avisar quando saiu pra entrega",
    "Recebe no PIX e não sabe quem pagou",
  ];
  const after = [
    "Pedido entra direto no painel, organizado",
    "Catálogo com foto, preço e estoque sempre atualizado",
    "Tudo num link — cliente vê e pede sozinho",
    "Push avisa cada status automaticamente, no celular do cliente",
    "PIX com confirmação automática e nota do cliente",
  ];
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-white to-brand-50/40">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-extrabold tracking-widest text-brand-600 uppercase">A diferença</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight">Pare de perder venda por desorganização.</h2>
          <p className="mt-4 text-ink-500">O cliente moderno quer pedir agora, do celular, num toque. Quem entrega essa experiência, ganha o pedido — e o próximo.</p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-rose-200/60 bg-white p-7">
            <div className="flex items-center gap-2 text-rose-700">
              <span className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </span>
              <span className="font-extrabold">Sem MercadoAki</span>
            </div>
            <ul className="mt-5 space-y-3">
              {before.map((b) => (
                <li key={b} className="flex gap-3 text-sm text-ink-700">
                  <span className="text-rose-400 mt-0.5">—</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-brand-300 bg-gradient-to-br from-white to-brand-50 p-7 shadow-xl shadow-brand-500/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-brand-300/30 rounded-full blur-3xl" />
            <div className="relative flex items-center gap-2 text-brand-700">
              <span className="w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12l5 5L20 7" /></svg>
              </span>
              <span className="font-extrabold">Com MercadoAki</span>
            </div>
            <ul className="relative mt-5 space-y-3">
              {after.map((a) => (
                <li key={a} className="flex gap-3 text-sm font-medium text-ink-700">
                  <svg className="w-4 h-4 text-brand-600 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12l5 5L20 7" /></svg>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Marketplace Hub (vitrine compartilhada) ────────────────── */
function MarketplaceHub() {
  const stores = [
    { n: "Padaria do Zé",        tag: "Padaria · 0,8 km",  rating: "4.9", c: "from-amber-300 to-amber-500",     hl: true,
      img: "https://images.unsplash.com/photo-1568254183919-78a4f43a2877?auto=format&fit=crop&w=400&q=70" },
    { n: "Hortifruti Bom Sabor", tag: "Mercado · 1,2 km",  rating: "4.8", c: "from-emerald-300 to-emerald-500",
      img: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=400&q=70" },
    { n: "Barbearia Lima",       tag: "Serviço · 2,1 km",  rating: "5.0", c: "from-stone-400 to-stone-700",
      img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=400&q=70" },
    { n: "Marmitaria da Tia",    tag: "Comida · 1,8 km",   rating: "4.9", c: "from-rose-300 to-rose-500",
      img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=70" },
    { n: "Pet Shop Faro Fino",   tag: "Pet · 3,0 km",      rating: "4.7", c: "from-sky-300 to-sky-500",
      img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=400&q=70" },
    { n: "Floricultura Iris",    tag: "Flores · 2,5 km",   rating: "5.0", c: "from-pink-300 to-pink-500",
      img: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=400&q=70" },
  ];
  return (
    <section id="hub" className="py-20 lg:py-28 bg-gradient-to-b from-white via-brand-50/40 to-white relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block text-[10px] font-extrabold tracking-widest text-brand-700 bg-brand-100 px-3 py-1 rounded-full uppercase">Hub MercadoAki</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-black tracking-tight">
            Sua marca <span className="bg-gradient-to-r from-brand-500 to-brand-900 bg-clip-text text-transparent">junto</span> nas nossas campanhas.
          </h2>
          <p className="mt-5 text-ink-500 leading-relaxed">
            O Hub MercadoAki é a <strong className="text-ink-700">vitrine das marcas que são nossas clientes</strong>.
            Toda vez que o MercadoAki investe em propaganda — redes sociais, mídia local, parcerias — sua loja aparece
            junto, na nossa comunicação. <strong className="text-ink-700">É exposição extra para a sua marca</strong>,
            que vem incluída por você estar com a gente.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-4 max-w-md">
            <div className="rounded-2xl bg-white border border-black/5 p-4">
              <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 11l9-7 9 7-9 7-9-7z"/><path d="M8 13v4a4 4 0 0 0 8 0v-4"/></svg>
              </div>
              <p className="mt-3 text-sm font-extrabold text-ink-700">Aparece nas nossas mídias</p>
              <p className="text-xs text-ink-500 mt-1">Instagram, redes locais e materiais de divulgação.</p>
            </div>
            <div className="rounded-2xl bg-white border border-black/5 p-4">
              <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>
              </div>
              <p className="mt-3 text-sm font-extrabold text-ink-700">Selo de confiança</p>
              <p className="text-xs text-ink-500 mt-1">Estar no Hub passa credibilidade ao consumidor.</p>
            </div>
            <div className="rounded-2xl bg-white border border-black/5 p-4">
              <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 12l2-2 4 4 8-8 4 4"/></svg>
              </div>
              <p className="mt-3 text-sm font-extrabold text-ink-700">Marca profissional</p>
              <p className="text-xs text-ink-500 mt-1">Sua identidade exposta com padrão visual forte.</p>
            </div>
            <div className="rounded-2xl bg-white border border-black/5 p-4">
              <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 21s-7-4.5-7-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-7 11-7 11h-4z"/></svg>
              </div>
              <p className="mt-3 text-sm font-extrabold text-ink-700">Tráfego compartilhado</p>
              <p className="text-xs text-ink-500 mt-1">Quem chega pelo Hub conhece também a sua loja.</p>
            </div>
          </div>
        </div>

        {/* Peça de campanha — Hub MercadoAki */}
        <div className="relative">
          <div className="absolute inset-0 bg-brand-200/30 blur-3xl rounded-full" />
          <div className="relative rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-brand-900 text-white shadow-2xl shadow-brand-900/30 overflow-hidden">
            {/* topo da peça */}
            <div className="px-6 pt-6 pb-4 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2">
                <Image src="/logo.png" alt="MercadoAki" width={28} height={28} />
                <p className="font-extrabold text-sm">Mercado<span className="text-brand-300">Aki</span></p>
              </div>
              <span className="text-[10px] font-extrabold tracking-widest text-brand-900 bg-brand-300 px-2.5 py-1 rounded-full uppercase">Campanha</span>
            </div>

            <div className="px-6 pt-5">
              <p className="text-[10px] font-extrabold tracking-widest text-brand-300 uppercase">Hub MercadoAki</p>
              <p className="mt-1 text-2xl font-black leading-tight">Conheça as marcas que estão com a gente.</p>
              <p className="mt-1 text-xs text-white/70">Comércio local · entrega rápida · pagamento seguro</p>
            </div>

            {/* grid de marcas */}
            <div className="px-5 py-5 grid grid-cols-3 gap-2.5">
              {stores.map((s, i) => (
                <div
                  key={s.n}
                  className={`relative rounded-2xl overflow-hidden ${s.hl ? "ring-2 ring-brand-300 shadow-lg shadow-brand-900/40" : ""}`}
                  style={{ animation: `fade-up .5s cubic-bezier(.22,1,.36,1) ${i * 0.08}s both` }}
                >
                  {s.hl && (
                    <span className="absolute top-1.5 left-1.5 z-10 text-[8px] font-extrabold text-brand-900 bg-brand-300 px-1.5 py-0.5 rounded-md uppercase tracking-wider">Sua loja</span>
                  )}
                  <div className={`relative aspect-square bg-gradient-to-br ${s.c}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.img} alt={s.n} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute bottom-1 left-1.5 text-white font-black text-2xl drop-shadow-lg select-none">{s.n[0]}</span>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm px-2 py-1.5">
                    <p className="text-[10px] font-extrabold text-white truncate leading-tight">{s.n}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* rodapé tipo cta de propaganda */}
            <div className="px-6 pb-6 pt-2 border-t border-white/10">
              <div className="flex items-center justify-between">
                <p className="text-[11px] text-white/70">Quer ver sua marca aqui?</p>
                <span className="text-[10px] font-extrabold tracking-widest bg-white text-brand-700 px-3 py-1.5 rounded-full uppercase">mercadoaki.com.br</span>
              </div>
            </div>
          </div>
          {/* etiqueta lateral */}
          <span className="absolute -top-3 -right-3 rotate-6 bg-white border border-brand-200 shadow-xl rounded-2xl px-3 py-2 text-[10px] font-extrabold text-brand-700 uppercase tracking-wider">Postado no Instagram do MercadoAki</span>
        </div>
      </div>
    </section>
  );
}

/* ── Route Optimizer ────────────────────────────────────────── */
function RouteOptimizer() {
  const stops = [
    { n: 1, name: "Pedido #LWB-218", addr: "R. das Acácias, 145" },
    { n: 2, name: "Pedido #LWB-220", addr: "Av. Brasil, 980" },
    { n: 3, name: "Pedido #LWB-221", addr: "R. dos Lírios, 32" },
    { n: 4, name: "Pedido #LWB-222", addr: "Pç. Central, 18" },
  ];
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        {/* Map mockup */}
        <div className="relative order-2 lg:order-1">
          <div className="absolute inset-0 bg-brand-100/40 blur-3xl rounded-full" />
          <div className="relative rounded-3xl bg-white border border-black/5 shadow-2xl shadow-brand-900/10 overflow-hidden">
            <div className="relative aspect-[5/4] bg-gradient-to-br from-brand-50 to-brand-100 overflow-hidden">
              {/* fake streets */}
              <svg viewBox="0 0 400 320" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                <defs>
                  <pattern id="streets" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M0 20 H40 M20 0 V40" stroke="#c8dcff" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="400" height="320" fill="url(#streets)" />
                {/* main avenues */}
                <path d="M0 100 H400" stroke="#a9c0ee" strokeWidth="6" />
                <path d="M150 0 V320" stroke="#a9c0ee" strokeWidth="6" />
                {/* optimized route */}
                <path
                  d="M70 250 C 130 200, 200 180, 250 110 S 330 40, 340 60"
                  stroke="url(#routeG)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray="6 6"
                />
                <defs>
                  <linearGradient id="routeG" x1="0" x2="1">
                    <stop offset="0" stopColor="#2563eb" />
                    <stop offset="1" stopColor="#0a1f5c" />
                  </linearGradient>
                </defs>
              </svg>

              {/* origin */}
              <div className="absolute" style={{ left: "12%", bottom: "18%" }}>
                <div className="w-9 h-9 rounded-2xl bg-ink-700 text-white flex items-center justify-center shadow-lg">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 10l9-7 9 7v10a2 2 0 0 1-2 2h-4v-7H10v7H6a2 2 0 0 1-2-2v-1"/></svg>
                </div>
                <span className="text-[9px] font-extrabold text-ink-700 bg-white/90 px-1.5 py-0.5 rounded mt-1 inline-block">Loja</span>
              </div>

              {/* stops */}
              {[
                { l: "30%", t: "60%", n: 1 },
                { l: "50%", t: "48%", n: 2 },
                { l: "68%", t: "30%", n: 3 },
                { l: "84%", t: "16%", n: 4 },
              ].map((p) => (
                <div key={p.n} className="absolute" style={{ left: p.l, top: p.t }}>
                  <div className="relative w-7 h-7 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white text-xs font-black flex items-center justify-center shadow-xl ring-4 ring-white">
                    {p.n}
                  </div>
                </div>
              ))}
            </div>

            {/* footer summary */}
            <div className="grid grid-cols-3 divide-x divide-black/5">
              <div className="p-4 text-center">
                <p className="text-[10px] font-bold text-ink-500 uppercase">Paradas</p>
                <p className="text-lg font-black text-ink-700">4</p>
              </div>
              <div className="p-4 text-center">
                <p className="text-[10px] font-bold text-ink-500 uppercase">Distância</p>
                <p className="text-lg font-black text-ink-700">7,2 km</p>
              </div>
              <div className="p-4 text-center bg-brand-50">
                <p className="text-[10px] font-bold text-brand-700 uppercase">Economia</p>
                <p className="text-lg font-black text-brand-700">−38%</p>
              </div>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <span className="inline-block text-[10px] font-extrabold tracking-widest text-brand-700 bg-brand-100 px-3 py-1 rounded-full uppercase">Para o lojista</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-black tracking-tight">Rota otimizada. Mais entrega, menos gasolina.</h2>
          <p className="mt-5 text-ink-500 leading-relaxed">
            Você abre o painel, vê os pedidos do dia agrupados, e o sistema desenha a melhor sequência de entregas — começando pela loja, fechando o ciclo com o menor caminho possível.
            Seu motoboy entrega mais em menos tempo. Você economiza combustível e o cliente recebe mais rápido.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-ink-700">
            {[
              "Agrupa pedidos por bairro e proximidade automaticamente",
              "Calcula a melhor sequência de paradas",
              "Mostra distância, tempo e economia estimada",
              "Funciona com qualquer entregador — Loggi, próprio ou freela",
            ].map((p) => (
              <li key={p} className="flex gap-2">
                <svg className="w-4 h-4 text-brand-600 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12l5 5L20 7" /></svg>
                <span>{p}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-2xl bg-gradient-to-br from-brand-700 to-brand-900 text-white p-5">
            <p className="text-xs font-extrabold tracking-widest text-brand-300 uppercase">Sequência de entrega de hoje</p>
            <ol className="mt-3 space-y-2">
              {stops.map((s) => (
                <li key={s.n} className="flex items-center gap-3 bg-white/5 backdrop-blur-sm rounded-xl px-3 py-2">
                  <span className="w-7 h-7 rounded-full bg-brand-500 text-white text-xs font-black flex items-center justify-center shrink-0">{s.n}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-extrabold leading-tight">{s.name}</p>
                    <p className="text-[11px] text-white/70 leading-tight">{s.addr}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Features grid ──────────────────────────────────────────── */
function Features() {
  return (
    <section id="features" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-extrabold tracking-widest text-brand-600 uppercase">Tudo que sua loja precisa</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight">Um sistema só, no lugar de cinco.</h2>
          <p className="mt-4 text-ink-500">Catálogo, pedidos, push automático, pagamento, agendamento, assinaturas, estoque e marketing. Tudo o que sua loja precisa, num lugar só.</p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f) => (
            <article key={f.title} className="feature-card group relative rounded-3xl border border-black/5 bg-white p-7 overflow-hidden">
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-brand-100/0 group-hover:bg-brand-100/60 rounded-full blur-3xl transition" />
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center shadow-md shadow-brand-500/30">
                  {f.icon}
                </div>
                {f.tag && (
                  <span className="mt-4 inline-block text-[10px] font-extrabold tracking-widest text-brand-700 uppercase">{f.tag}</span>
                )}
                <h3 className="mt-1 text-lg font-extrabold text-ink-700 leading-snug">{f.title}</h3>
                <p className="mt-2 text-sm text-ink-500 leading-relaxed">{f.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Push notification demo ─────────────────────────────────── */
function PushDemo() {
  const notifs = [
    { tag: "Pedido criado",     title: "Recebemos seu pedido!",          text: "#LWB-219 está aguardando confirmação da loja.", time: "agora" },
    { tag: "Confirmado",        title: "Pedido confirmado",              text: "Já estamos preparando seu pedido. Obrigado!", time: "1 min" },
    { tag: "Saiu para entrega", title: "Seu pedido saiu pra entrega",    text: "O entregador está a caminho. Toque para acompanhar.", time: "12 min" },
    { tag: "Entregue",          title: "Pedido entregue",                text: "Avalia a gente? Sua nota ajuda outras pessoas.", time: "28 min" },
  ];
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-brand-50/40 via-white to-white">
      <div className="mx-auto max-w-6xl px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-xs font-extrabold tracking-widest text-brand-600 uppercase">Push automático</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight">O celular do cliente avisa sozinho. Você foca no atendimento.</h2>
          <p className="mt-4 text-ink-500 leading-relaxed">
            A cada mudança no painel da sua loja, o cliente recebe uma notificação no celular pelo app MercadoAki — instantânea,
            no número certo do pedido, com o nome da sua loja.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-ink-700">
            {[
              "Notificação na hora, direto no celular do cliente",
              "Mensagem personalizada por status do pedido",
              "Cliente toca e cai direto no acompanhamento dentro do app",
              "Comunicação registrada e rastreável por pedido",
            ].map((p) => (
              <li key={p} className="flex gap-2">
                <svg className="w-4 h-4 text-brand-600 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12l5 5L20 7" /></svg>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-brand-100/40 blur-3xl rounded-full" />
          <div className="relative bg-gradient-to-br from-[#0a1f5c] via-[#1740b3] to-[#020a2c] rounded-[2.5rem] p-5 shadow-2xl shadow-brand-900/30">
            <div className="flex items-center justify-between text-white/90">
              <p className="text-[11px] font-bold tracking-wide">9:41</p>
              <div className="flex items-center gap-1">
                <span className="text-[10px] font-bold">5G</span>
                <svg viewBox="0 0 24 12" className="w-6 h-3" fill="currentColor"><rect x="0" y="0" width="20" height="12" rx="2" fillOpacity=".3" /><rect x="1" y="1" width="16" height="10" rx="1.5" /></svg>
              </div>
            </div>
            <p className="mt-6 text-center text-white/90 text-5xl font-thin tracking-tight">terça-feira</p>
            <p className="text-center text-white text-7xl font-black leading-none mt-1">9:41</p>

            <div className="mt-8 space-y-2.5 pb-2">
              {notifs.map((n, i) => (
                <div
                  key={i}
                  className="bg-white/95 backdrop-blur rounded-2xl px-3.5 py-3 shadow-lg"
                  style={{ animation: `fade-up .6s cubic-bezier(.22,1,.36,1) ${i * 0.15}s both` }}
                >
                  <div className="flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 6 3 9H3c0-3 3-2 3-9z" />
                        <path d="M10 21a2 2 0 0 0 4 0" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-[10px] font-extrabold text-brand-700 uppercase tracking-wider">MercadoAki · {n.tag}</p>
                        <span className="text-[10px] text-ink-500">{n.time}</span>
                      </div>
                      <p className="text-[13px] font-extrabold text-ink-700 mt-0.5 leading-tight">{n.title}</p>
                      <p className="text-xs text-ink-500 mt-0.5 leading-snug">{n.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── How it works ───────────────────────────────────────────── */
function HowItWorks() {
  return (
    <section id="how" className="py-20 lg:py-28 bg-ink-700 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 20%, #1740b3 0%, transparent 60%)" }} />
      <div className="relative mx-auto max-w-6xl px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-extrabold tracking-widest text-brand-300 uppercase">Como funciona</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight">Do cadastro à primeira venda, com a gente do seu lado.</h2>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {STEPS.map((s, i) => (
            <div key={s.n} className="relative rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 p-7">
              <span className="absolute -top-5 left-7 text-5xl font-black bg-gradient-to-b from-brand-300 to-brand-500 bg-clip-text text-transparent">{s.n}</span>
              <h3 className="mt-6 text-xl font-extrabold">{s.title}</h3>
              <p className="mt-2 text-sm text-white/70 leading-relaxed">{s.desc}</p>
              {i < STEPS.length - 1 && (
                <svg className="hidden md:block absolute top-1/2 -right-4 w-8 h-8 text-brand-300/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Lojista Dashboard ──────────────────────────────────────── */
function LojistaDashboard() {
  const queue = [
    { n: "#LWB-225", c: "Maria S.", t: "R$ 49,80", st: "Confirmado", color: "bg-brand-100 text-brand-700" },
    { n: "#LWB-226", c: "João P.",  t: "R$ 32,00", st: "Saiu p/ entrega", color: "bg-amber-100 text-amber-700" },
    { n: "#LWB-227", c: "Carla M.", t: "R$ 78,50", st: "Pendente", color: "bg-rose-100 text-rose-700" },
    { n: "#LWB-228", c: "Bruno A.", t: "R$ 22,00", st: "Entregue", color: "bg-emerald-100 text-emerald-700" },
  ];
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-brand-50/40 to-white">
      <div className="mx-auto max-w-6xl px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block text-[10px] font-extrabold tracking-widest text-brand-700 bg-brand-100 px-3 py-1 rounded-full uppercase">Para você, lojista</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-black tracking-tight">Um painel só. A operação inteira no controle.</h2>
          <p className="mt-5 text-ink-500 leading-relaxed">
            Acompanha pedido em tempo real, gerencia estoque, fatura do dia, lista de clientes que mais compram, agendamentos da semana
            e a rota dos entregadores. Tudo no <strong className="text-ink-700">mesmo painel</strong>, organizado pra quem está no balcão e precisa de informação na hora.
          </p>

          <div className="mt-7 grid sm:grid-cols-2 gap-3">
            {[
              { t: "Pedidos em tempo real",    d: "Tocou o sino, pedido novo entrou." },
              { t: "Relatório de venda",       d: "Faturamento por dia, semana, mês." },
              { t: "Controle de estoque",      d: "Cada venda baixa, alerta no mínimo." },
              { t: "Cadastro de clientes",     d: "Veja quem mais comprou e quando." },
              { t: "Agendamento de serviço",   d: "Agenda da semana num calendário." },
              { t: "Cupons e promoções",       d: "Crie em segundos, divulgue na hora." },
            ].map((c) => (
              <div key={c.t} className="rounded-xl bg-white border border-black/5 p-3.5">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-brand-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12l5 5L20 7" /></svg>
                  <p className="text-sm font-extrabold text-ink-700">{c.t}</p>
                </div>
                <p className="mt-1 text-xs text-ink-500 leading-snug pl-6">{c.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Dashboard mockup */}
        <div className="relative">
          <div className="absolute -inset-4 bg-brand-300/20 blur-3xl rounded-full" />
          <div className="relative rounded-2xl bg-ink-700 p-2.5 shadow-2xl shadow-brand-900/40">
            {/* window chrome */}
            <div className="flex items-center gap-1.5 pb-2 px-1">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <p className="ml-auto text-[10px] font-bold text-white/60">painel.mercadoaki.com.br</p>
            </div>

            <div className="bg-white rounded-xl overflow-hidden">
              {/* topbar */}
              <div className="flex items-center justify-between border-b border-black/5 px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-black text-xs">P</div>
                  <p className="text-sm font-extrabold text-ink-700">Padaria do Zé</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="relative">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 text-ink-500" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 6 3 9H3c0-3 3-2 3-9z"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>
                    <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-500 text-white text-[8px] font-black rounded-full flex items-center justify-center">3</span>
                  </span>
                </div>
              </div>

              {/* stats */}
              <div className="grid grid-cols-3 divide-x divide-black/5">
                <div className="p-3.5">
                  <p className="text-[10px] font-bold text-ink-500 uppercase">Hoje</p>
                  <p className="text-lg font-black text-ink-700">R$ 1.840</p>
                  <p className="text-[10px] text-emerald-600 font-bold">+18% vs ontem</p>
                </div>
                <div className="p-3.5">
                  <p className="text-[10px] font-bold text-ink-500 uppercase">Pedidos</p>
                  <p className="text-lg font-black text-ink-700">42</p>
                  <p className="text-[10px] text-ink-500 font-medium">9 em andamento</p>
                </div>
                <div className="p-3.5">
                  <p className="text-[10px] font-bold text-ink-500 uppercase">Ticket médio</p>
                  <p className="text-lg font-black text-ink-700">R$ 43,80</p>
                  <p className="text-[10px] text-emerald-600 font-bold">+R$ 2,40</p>
                </div>
              </div>

              {/* pedidos table */}
              <div className="px-3 pb-3">
                <p className="text-[10px] font-bold text-ink-500 uppercase tracking-wider px-1.5 pt-2">Fila de pedidos</p>
                <div className="mt-2 space-y-1.5">
                  {queue.map((q) => (
                    <div key={q.n} className="flex items-center gap-2 bg-gray-50 rounded-lg px-2.5 py-2">
                      <span className="text-[10px] font-mono font-bold text-ink-700 w-14 shrink-0">{q.n}</span>
                      <span className="text-[11px] text-ink-700 flex-1 truncate">{q.c}</span>
                      <span className="text-[11px] font-extrabold text-ink-700">{q.t}</span>
                      <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider ${q.color}`}>{q.st}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Customer-facing app ────────────────────────────────────── */
function CustomerApp() {
  return (
    <section id="app" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1 relative">
          <div className="grid grid-cols-2 gap-4">
            {[
              { t: "Pedido fácil", d: "Cliente escolhe, paga e acompanha em poucos toques." },
              { t: "PIX em 1 toque", d: "Copia o código ou escaneia. Confirmação automática." },
              { t: "Notificação push", d: "Avisa quando o pedido sai pra entrega." },
              { t: "Histórico salvo", d: "Pedidos antigos para repetir em 1 clique." },
            ].map((c, i) => (
              <div key={c.t} className={`rounded-2xl border border-black/5 bg-white p-5 ${i % 2 === 0 ? "translate-y-4" : ""}`}>
                <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center font-extrabold text-sm">{i + 1}</div>
                <p className="mt-3 font-bold text-sm text-ink-700">{c.t}</p>
                <p className="mt-1 text-xs text-ink-500 leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <p className="text-xs font-extrabold tracking-widest text-brand-600 uppercase">Para o seu cliente</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight">Tão fácil de usar que vó pede sozinha.</h2>
          <p className="mt-4 text-ink-500 leading-relaxed">
            O cliente baixa o app no Google Play (iOS em breve), ou abre direto o link da sua loja no navegador. Escolhe, paga no PIX e recebe.
            E se gostou, no próximo pedido é só repetir.
          </p>
          <div className="mt-6 inline-flex items-start gap-3 rounded-2xl bg-brand-50 border border-brand-100 px-4 py-3 max-w-md">
            <svg className="w-6 h-6 text-brand-700 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s-7-4.5-7-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-7 11-7 11h-4z" /></svg>
            <p className="text-sm text-ink-700">Quanto mais simples para o cliente, mais ele volta. A nossa obsessão é tirar atrito de cada toque até o pedido sair.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Fit (para quem é) ──────────────────────────────────────── */
function Fit() {
  return (
    <section id="fit" className="py-20 lg:py-28 bg-gradient-to-b from-white to-brand-50/40">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-extrabold tracking-widest text-brand-600 uppercase">Para quem é</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight">Feito sob medida — para o jeito do seu negócio.</h2>
          <p className="mt-4 text-ink-500">Cada loja tem sua particularidade. A gente adapta a plataforma ao jeito do seu negócio.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FIT.map((f, i) => (
            <div key={f.title} className="rounded-2xl bg-white border border-black/5 p-6 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-500/5 transition">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center text-xs font-extrabold">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-extrabold text-ink-700 text-sm leading-tight">{f.title}</h3>
              </div>
              <p className="mt-3 text-sm text-ink-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-ink-500 mt-10">
          Tem outro segmento em mente? <a href="#cta" className="text-brand-700 font-bold underline decoration-brand-300 underline-offset-4">Fala com a gente</a> — provavelmente cabe.
        </p>
      </div>
    </section>
  );
}

/* ── Investment ─────────────────────────────────────────────── */
function Investment() {
  const inclusions = [
    "Plataforma personalizada com a identidade da sua loja",
    "Presença no app MercadoAki (Android e, em breve, iOS)",
    "Link público da sua loja para divulgar onde quiser",
    "Catálogo, pedidos, agendamento e assinaturas",
    "Push automático no celular do cliente em cada status do pedido",
    "Integração de pagamento PIX, débito e crédito",
    "Onboarding completo com você e seu time",
    "Hospedagem, atualizações e suporte humano direto",
  ];
  return (
    <section id="pricing" className="py-20 lg:py-28 bg-gradient-to-b from-brand-50/40 to-white">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-extrabold tracking-widest text-brand-600 uppercase">Investimento</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight">Um valor único. Tudo incluído.</h2>
          <p className="mt-4 text-ink-500">
            Plano único, transparente. Uma plataforma completa, com a cara da sua loja, por um valor que cabe no orçamento.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-5 gap-5">
          {/* Card de preço — destaque */}
          <div className="lg:col-span-3 relative rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-brand-900 text-white p-8 md:p-10 shadow-2xl shadow-brand-900/30 overflow-hidden">
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-brand-300/30 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-brand-500/30 rounded-full blur-3xl" />
            <div className="relative">
              <span className="inline-block text-[10px] font-extrabold tracking-widest text-brand-900 bg-brand-300 px-3 py-1 rounded-full uppercase">Plano único</span>
              <div className="mt-5 flex items-end gap-2">
                <span className="text-6xl md:text-7xl font-black leading-none tracking-tight">R$ 120</span>
                <span className="text-white/70 font-semibold pb-2">/mês</span>
              </div>
              <p className="mt-2 text-white/80 text-sm">Contrato mínimo de 12 meses · pagamento via PIX, cartão de débito ou crédito.</p>

              <div className="mt-7 grid sm:grid-cols-2 gap-x-5 gap-y-2.5 text-sm">
                {inclusions.map((i) => (
                  <div key={i} className="flex gap-2">
                    <svg className="w-4 h-4 text-brand-300 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12l5 5L20 7" /></svg>
                    <span className="text-white/90">{i}</span>
                  </div>
                ))}
              </div>

              <a href="#cta" className="mt-8 inline-flex items-center justify-center gap-2 bg-white text-brand-700 font-extrabold px-6 py-4 rounded-2xl shadow-xl hover:-translate-y-0.5 transition">
                Quero receber uma proposta
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>

              {/* Bandeiras de pagamento */}
              <div className="mt-6 flex items-center gap-2 text-[11px] text-white/70 font-semibold">
                <span className="uppercase tracking-widest">Aceita</span>
                <span className="px-2 py-1 rounded-md bg-white/10 border border-white/15 font-bold tracking-wide">PIX</span>
                <span className="px-2 py-1 rounded-md bg-white/10 border border-white/15 font-bold tracking-wide">DÉBITO</span>
                <span className="px-2 py-1 rounded-md bg-white/10 border border-white/15 font-bold tracking-wide">CRÉDITO</span>
              </div>
            </div>
          </div>

          {/* Card lateral — como funciona */}
          <div className="lg:col-span-2 rounded-3xl bg-white border border-black/5 p-8 flex flex-col">
            <p className="text-xs font-extrabold tracking-widest text-brand-600 uppercase">Como funciona a conversa</p>
            <h3 className="mt-3 text-2xl font-black text-ink-700 leading-tight">Conversa leve, no seu tempo.</h3>
            <ol className="mt-6 space-y-4 text-sm text-ink-700">
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-brand-50 text-brand-700 font-extrabold flex items-center justify-center text-xs shrink-0">1</span>
                <span>Você nos conta sobre seu negócio (5 a 10 min).</span>
              </li>
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-brand-50 text-brand-700 font-extrabold flex items-center justify-center text-xs shrink-0">2</span>
                <span>A gente apresenta a plataforma e tira todas as dúvidas.</span>
              </li>
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-brand-50 text-brand-700 font-extrabold flex items-center justify-center text-xs shrink-0">3</span>
                <span>Se fizer sentido, montamos sua loja personalizada e entregamos pronta.</span>
              </li>
            </ol>
            <div className="mt-7 rounded-2xl bg-brand-50 border border-brand-100 p-4 text-xs text-ink-700 leading-relaxed">
              <p className="font-extrabold text-brand-700">Por que 12 meses?</p>
              <p className="mt-1">É o tempo certo para a sua loja maturar na plataforma, seu time pegar o jeito e seus clientes criarem o hábito de comprar com você pelo MercadoAki.</p>
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-ink-700 font-semibold mt-10 max-w-2xl mx-auto">
          Mensalidade única, tudo incluído — adesão, processamento de pedidos e vendas. <span className="text-brand-700">O valor que você combina é o valor que você paga.</span>
        </p>
      </div>
    </section>
  );
}

/* ── FAQ ────────────────────────────────────────────────────── */
function Faq() {
  return (
    <section id="faq" className="py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-extrabold tracking-widest text-brand-600 uppercase">Perguntas frequentes</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight">Tudo que você quer saber antes de começar.</h2>
        </div>
        <div className="mt-12 space-y-3">
          {FAQ.map((f, i) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-black/5 bg-white p-5 open:shadow-md open:border-brand-300 transition"
              open={i === 0}
            >
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <span className="font-bold text-ink-700">{f.q}</span>
                <span className="w-7 h-7 rounded-full bg-brand-50 text-brand-700 flex items-center justify-center group-open:rotate-45 transition">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </summary>
              <p className="mt-3 text-sm text-ink-500 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Final CTA ──────────────────────────────────────────────── */
function FinalCta() {
  return (
    <section id="cta" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-700 via-brand-600 to-brand-900 text-white p-10 md:p-16 shadow-2xl shadow-brand-900/30">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-brand-300/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-brand-500/30 rounded-full blur-3xl" />
          <div className="relative grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-black leading-tight tracking-tight">Vamos conversar sobre a sua loja?</h2>
              <p className="mt-5 text-white/80 leading-relaxed max-w-md">
                Uma conversa rápida e direta. A gente entende seu negócio, te mostra como o MercadoAki encaixa
                e seguimos no seu tempo, com clareza em cada passo.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:items-end">
              <a href="https://wa.me/5500000000000" className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-white text-brand-700 font-extrabold px-6 py-4 rounded-2xl shadow-xl hover:-translate-y-0.5 transition">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-emerald-600" fill="currentColor"><path d="M20.5 3.5A11.8 11.8 0 0 0 3.2 19.6L2 22l2.5-1.2A11.8 11.8 0 1 0 20.5 3.5zM12 21a9 9 0 0 1-4.6-1.3l-.3-.2-2.3.6.6-2.2-.2-.3A9 9 0 1 1 12 21zm5.2-6.8c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.2-.7.2s-.8.9-1 1.1c-.2.2-.4.2-.7 0a7.4 7.4 0 0 1-3.7-3.2c-.3-.5.3-.5.8-1.5.1-.2 0-.4 0-.6 0-.2-.7-1.6-.9-2.2-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 3 1.3 3.2c.2.2 2.2 3.4 5.5 4.7 2.7 1 3.2.8 3.8.8.6 0 1.7-.7 2-1.4.3-.6.3-1.2.2-1.4-.1-.2-.3-.3-.5-.4z" /></svg>
                Falar agora no WhatsApp
              </a>
              <a href="mailto:contato@mercadoaki.com.br" className="text-sm text-white/80 hover:text-white">ou mande um e-mail para contato@mercadoaki.com.br →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Footer ─────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 py-12 grid md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="MercadoAki" width={32} height={32} />
            <span className="font-extrabold tracking-tight">Mercado<span className="text-brand-500">Aki</span></span>
          </div>
          <p className="mt-3 text-sm text-ink-500 max-w-sm leading-relaxed">
            A plataforma que coloca sua loja inteira no celular do cliente — catálogo, pedidos, push automático e pagamento, num link só.
          </p>
        </div>
        <div>
          <p className="text-xs font-extrabold tracking-widest text-ink-700 uppercase">Produto</p>
          <ul className="mt-3 space-y-2 text-sm text-ink-500">
            <li><a href="#features" className="hover:text-brand-600">Funcionalidades</a></li>
            <li><a href="#fit" className="hover:text-brand-600">Para quem é</a></li>
            <li><a href="#pricing" className="hover:text-brand-600">Investimento</a></li>
            <li><a href="#how" className="hover:text-brand-600">Como funciona</a></li>
            <li><a href="#faq" className="hover:text-brand-600">FAQ</a></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-extrabold tracking-widest text-ink-700 uppercase">Empresa</p>
          <ul className="mt-3 space-y-2 text-sm text-ink-500">
            <li><a href="#" className="hover:text-brand-600">Sobre</a></li>
            <li><a href="#" className="hover:text-brand-600">Contato</a></li>
            <li><a href="#" className="hover:text-brand-600">Termos</a></li>
            <li><a href="#" className="hover:text-brand-600">Privacidade</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-black/5">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-5 flex flex-col md:flex-row gap-2 items-center justify-between text-xs text-ink-500">
          <p>© {new Date().getFullYear()} MercadoAki. Todos os direitos reservados.</p>
          <p>Feito por lojista, para lojista.</p>
        </div>
      </div>
    </footer>
  );
}
