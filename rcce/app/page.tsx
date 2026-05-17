// ============================================================================
// DADOS DA MENTORIA - CRONOGRAMA, PREÇOS E CONTEÚDOS (ALTERE AQUI)
// ============================================================================

const workshopBadges = [
  { title: "Datas", desc: "11, 15 e 17 de junho/2026" },
  { title: "Formato", desc: "100% online e ao vivo" },
  { title: "Garantia", desc: "Certificado incluso" },
  { title: "Suporte", desc: "Plantão técnico ao vivo" }
];

const painCards = [
  { icon: "📄", title: "Recebe relatórios e aceita sem questionar", desc: "Sem segurança para validar se os dados recebidos fazem sentido." },
  { icon: "⚠️", title: "Confunde CPV, CMV e CSV", desc: "Conceitos próximos, mas com impactos diferentes na análise contábil." },
  { icon: "📉", title: "Não entende reflexos reais na DRE", desc: "O número fecha, mas a interpretação fica frágil." },
  { icon: "📦", title: "Insegurança com estoque e custos", desc: "Dúvidas sobre movimentações, classificações e efeitos no resultado." },
  { icon: "🔎", title: "Falta leitura crítica das informações", desc: "O profissional executa, mas não questiona inconsistências." },
  { icon: "🛡️", title: "Medo de erro técnico", desc: "Um detalhe mal interpretado pode distorcer o resultado." }
];

const modules = [
  { icon: "🏭", title: "Tipos de custos", desc: "Diferenças práticas entre comércio, indústria e serviços." },
  { icon: "📦", title: "Estoque e resultado", desc: "Como movimentações impactam diretamente a DRE." },
  { icon: "🧮", title: "CPV, CMV e CSV", desc: "Conceito, lógica, cálculo e principais erros." },
  { icon: "🛡️", title: "Inconsistências", desc: "Como reconhecer distorções antes que virem problema." },
  { icon: "📑", title: "Relatórios de estoque", desc: "Como interpretar dados recebidos dos clientes." },
  { icon: "🏷️", title: "CFOPs relevantes", desc: "Impactos fiscais e contábeis ligados a estoque e custo." },
  { icon: "🎯", title: "Informação confiável", desc: "Como entregar uma análise mais segura." },
  { icon: "🚀", title: "Fim do piloto automático", desc: "Desenvolva visão técnica para questionar e interpretar." }
];

const timelineSchedule = [
  { date: "11/06/2026", hour: "19h às 21h", title: "Fundamentos + estrutura técnica", items: ["Conceitos essenciais", "Tipos de custos", "Impactos contábeis", "Lógica operacional"] },
  { date: "15/06/2026", hour: "19h às 21h", title: "Aplicação prática", items: ["Estoque", "Movimentações", "Reflexos na DRE", "Inconsistências comuns"] },
  { date: "17/06/2026", hour: "19h às 20h", title: "Plantão técnico ao vivo", items: ["Dúvidas reais", "Situações práticas", "Esclarecimentos finais", "Aplicação no dia a dia"] }
];

const faqList = [
  { q: "1. É gravado?", a: "O workshop é ao vivo. A proposta principal é interação e aplicação prática em tempo real." },
  { q: "2. Preciso ter experiência?", a: "Não obrigatoriamente. Ter contato com rotina contábil ajuda, mas o conteúdo será conduzido com didática prática." },
  { q: "3. Sou estudante. Posso participar?", a: "Sim. O workshop é indicado para estudantes que querem entender melhor estoque, custos e DRE na prática." },
  { q: "4. Vai ter certificado?", a: "Sim. Haverá certificado de participação ao final do treinamento." },
  { q: "5. Vou receber material?", a: "Sim. O material de apoio prático está incluso no valor do investimento." },
  { q: "6. Como funciona a inscrição?", a: "Clique em qualquer botão da página para ser direcionado ao WhatsApp do Ricardo Camargo e finalizar sua vaga." }
];

// ============================================================================
// ESTRUTURA DO SITE PREMIUM (NAVY & GOLD)
// ============================================================================

export default function MentoriaPage() {
  return (
    <main className="bg-[#061527] text-slate-100 min-h-screen font-sans antialiased selection:bg-[#D4AF37] selection:text-black">
      
      {/* HEADER CORPORATIVO PREMIUM */}
      <header className="bg-[#061527]/90 border-b border-slate-800 fixed w-full top-0 left-0 z-50 py-5 backdrop-blur-sm transition-all duration-300">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <a className="flex items-center gap-3 text-white" href="#top" aria-label="RC Controladoria Estratégica">
            <span className="font-serif text-[#D4AF37] text-3xl font-black tracking-tighter leading-none">RC</span>
            <span className="text-xs font-extrabold uppercase tracking-widest leading-tight text-[#F2D98A]">
              Controladoria<br />Estratégica
            </span>
          </a>
          
          <nav className="hidden md:block">
            <ul className="flex gap-8 list-none text-xs font-bold uppercase tracking-wider text-slate-300">
              <li><a href="#dores" className="hover:text-[#F2D98A] transition-colors">A Dor</a></li>
              <li><a href="#conteudo" className="hover:text-[#F2D98A] transition-colors">Conteúdo</a></li>
              <li><a href="#cronograma" className="hover:text-[#F2D98A] transition-colors">Cronograma</a></li>
              <li><a href="#investimento" className="hover:text-[#F2D98A] transition-colors">Investimento</a></li>
              <li><a href="#faq" className="hover:text-[#F2D98A] transition-colors">FAQ</a></li>
            </ul>
          </nav>

          <a className="hidden md:inline-flex items-center justify-center border border-[#D4AF37]/50 text-[#F2D98A] bg-[#D4AF37]/5 px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-[#D4AF37] hover:text-black transition-all duration-300" 
             href="https://wa.me/5512988079483?text=Ol%C3%A1%20Ricardo.%20Vi%20a%20landing%20page%20do%20workshop%20Dominando%20Estoque%2C%20Custos%20e%20os%20Impactos%20no%20DRE%20na%20Pr%C3%A1tica%20e%20quero%20garantir%20minha%20vaga." 
             target="_blank" rel="noopener noreferrer">
            Falar no WhatsApp
          </a>
        </div>
      </header>

      {/* HERO SECTION / APRESENTAÇÃO EXECUTIVA */}
      <section className="min-h-screen pt-32 pb-16 bg-[#061527] flex items-center relative overflow-hidden" id="top">
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:56px_56px]"></div>
        <div className="absolute w-[600px] h-[600px] -right-40 top-20 border border-[#D4AF37]/20 rounded-full pointer-events-none hidden lg:block"></div>
        
        <div className="container mx-auto px-4 grid lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7">
            <div className="text-[#D4AF37] font-black uppercase tracking-widest text-xs mb-3">Workshop técnico ao vivo</div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-none mb-6 uppercase text-white">
              Dominando <span className="text-[#D4AF37]">Estoque, Custos</span> e os Impactos no <span className="text-[#D4AF37]">DRE</span> na Prática
            </h1>
            <p className="text-slate-300 text-lg md:text-xl font-medium leading-relaxed mb-8 max-w-2xl">
              Treinamento técnico ao vivo para profissionais contábeis que querem interpretar números com segurança — e não apenas executar rotinas automáticas.
            </p>
            
            {/* BADGES METRICS */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8 max-w-3xl">
              {workshopBadges.map((badge, i) => (
                <div key={i} className="border border-slate-800 rounded-xl p-3 bg-[#0A1F35] hover:border-[#D4AF37] transition-all duration-300">
                  <span className="block text-slate-400 text-[10px] uppercase tracking-wider font-semibold">{badge.title}</span>
                  <span className="text-white text-sm font-bold mt-0.5 block leading-tight">{badge.desc}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a href="https://wa.me/5512988079483?text=Ol%C3%A1%20Ricardo.%20Vi%20a%20landing%20page%20do%20workshop%20Dominando%20Estoque%2C%20Custos%20e%20os%20Impactos%20no%20DRE%20na%20Pr%C3%A1tica%20e%20quero%20garantir%20minha%20vaga." 
                 target="_blank" rel="noopener noreferrer"
                 className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black px-8 py-4 rounded-xl tracking-wide hover:scale-105 transition-all shadow-[0_14px_30px_rgba(16,185,129,0.2)] text-center w-full sm:w-auto">
                🟢 Quero garantir minha vaga
              </a>
              <a href="#conteudo" className="border border-slate-700 text-[#F2D98A] bg-slate-800/30 px-8 py-4 rounded-xl font-bold tracking-wide hover:bg-slate-800 text-center w-full sm:w-auto transition-all">
                Ver o que vou aprender
              </a>
            </div>
            <p className="text-slate-400 text-xs mt-4">Atendimento direto via WhatsApp com Ricardo Camargo.</p>
          </div>

          {/* FOTO INSTRUTOR HERO */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[420px] rounded-[34px] overflow-hidden border border-slate-800 shadow-[0_0_30px_rgba(212,175,55,0.1)] group transition-all duration-500 hover:border-[#D4AF37]">
              <img src="/ricardo-hero.png" alt="Ricardo Camargo" className="w-full h-[520px] object-cover object-top transition duration-500 group-hover:scale-105" />
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-[#061527] via-[#061527]/40 to-transparent p-6 pt-16">
                <span className="block text-[#F2D98A] text-lg font-black uppercase tracking-wide">Ricardo Camargo</span>
                <p className="text-xs text-slate-300 font-medium leading-relaxed mt-1">
                  Contador | Controller | Consultor em Controladoria Estratégica
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO: AS DORES DO MERCADO */}
      <section className="py-24 bg-gradient-to-b from-[#061527] to-[#040d18]" id="dores">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-[#D4AF37] font-bold uppercase tracking-widest text-xs mb-2">A realidade da rotina contábil</div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4 text-white">Você executa os fechamentos, mas vive esses problemas?</h2>
            <p className="text-slate-400 text-base md:text-lg">Muitos profissionais operam processos no piloto automático sem compreender perfeitamente os reflexos cruzados.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {painCards.map((card, i) => (
              <div key={i} className="bg-[#0A1F35]/60 p-6 rounded-[22px] border border-slate-800/80 transition-all duration-300 hover:border-[#D4AF37] hover:shadow-[0_0_20px_rgba(212,175,55,0.1)] group">
                <div className="w-12 h-12 flex items-center justify-center border border-[#D4AF37]/30 text-xl rounded-xl mb-4 bg-[#D4AF37]/5 group-hover:bg-[#D4AF37]/10 transition-all">
                  {card.icon}
                </div>
                <h3 className="text-base font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors">{card.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO: ANTES E DEPOIS (TRANSFORMAÇÃO) */}
      <section className="py-24 bg-[#061527] relative">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-[#D4AF37] font-bold uppercase tracking-widest text-xs mb-2">Transformação profissional</div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4 text-white">O objetivo é sair da execução mecânica para a interpretação segura</h2>
            <p className="text-slate-400 text-lg">Este workshop foi estruturado para desenvolver visão crítica e maestria em análises corporativas.</p>
          </div>

          <div className="grid md:grid-cols-7 gap-6 items-center max-w-5xl mx-auto">
            <div className="md:col-span-3 border border-red-900/30 rounded-[22px] p-8 bg-red-950/10 shadow-lg">
              <h3 className="text-red-400 text-xl font-black uppercase tracking-wider mb-6">Antes</h3>
              <ul className="space-y-3 font-medium text-sm text-slate-300">
                <li className="flex items-start gap-2.5"><span className="text-red-500">✕</span> Executa sem visão analítica profunda</li>
                <li className="flex items-start gap-2.5"><span className="text-red-500">✕</span> Insegurança técnica com auditorias</li>
                <li className="flex items-start gap-2.5"><span className="text-red-500">✕</span> Confusão recorrente entre CPV, CMV e CSV</li>
                <li className="flex items-start gap-2.5"><span className="text-red-500">✕</span> Dificuldade para rastrear erros de estoque</li>
              </ul>
            </div>
            
            <div className="md:col-span-1 flex justify-center">
              <div className="w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-r from-[#D4AF37] to-[#F2D98A] text-[#061527] text-2xl font-black rotate-90 md:rotate-0">
                ➔
              </div>
            </div>

            <div className="md:col-span-3 border border-emerald-900/30 rounded-[22px] p-8 bg-emerald-950/10 shadow-lg">
              <h3 className="text-[#F2D98A] text-xl font-black uppercase tracking-wider mb-6">Depois</h3>
              <ul className="space-y-3 font-medium text-sm text-slate-300">
                <li className="flex items-start gap-2.5"><span className="text-emerald-400">✓</span> Leitura crítica e autônoma da informação</li>
                <li className="flex items-start gap-2.5"><span className="text-emerald-400">✓</span> Segurança técnica incontestável</li>
                <li className="flex items-start gap-2.5"><span className="text-emerald-400">✓</span> Entendimento real dos impactos fiscais</li>
                <li className="flex items-start gap-2.5"><span className="text-emerald-400">✓</span> Capacidade de mitigar riscos antes da DRE</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO: CONTEÚDO PROGRAMÁTICO */}
      <section className="py-24 bg-gradient-to-b from-[#061527] to-[#030b14]" id="conteudo">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-[#D4AF37] font-bold uppercase tracking-widest text-xs mb-2">Grade de Conteúdo</div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4 text-white">O que você vai dominar na prática</h2>
            <p className="text-slate-400 text-lg">Um plano estruturado para mapear movimentações, analisar margens e blindar relatórios.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {modules.map((mod, i) => (
              <div key={i} className="bg-[#0A1F35] p-6 rounded-[22px] border border-slate-800/60 transition-all duration-300 hover:border-[#D4AF37] hover:shadow-[0_0_20px_rgba(212,175,55,0.1)] group">
                <div className="text-lg mb-3 text-[#D4AF37] font-bold">{mod.icon}</div>
                <h3 className="text-base font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors">{mod.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{mod.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO: CRONOGRAMA / TIMELINE */}
      <section className="py-24 bg-[#030b14]" id="cronograma">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-[#D4AF37] font-bold uppercase tracking-widest text-xs mb-2">Cronograma Executivo</div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4 text-white">Três encontros estratégicos ao vivo</h2>
            <p className="text-slate-400 text-lg">Construção de base sólida, laboratório prático e plantão técnico tira-dúvidas.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-24 items-center relative z-10">
            {timelineSchedule.map((step, i) => (
              <div key={i} className="border border-slate-800 rounded-[22px] p-6 bg-[#061527]/50 shadow-xl relative group hover:border-[#D4AF37] transition-all">
                <div className="text-[#F2D98A] text-xl font-black mb-1">{step.date}</div>
                <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-4">{step.hour}</div>
                <h3 className="text-base font-bold text-white mb-4 uppercase tracking-tight">{step.title}</h3>
                <ul className="space-y-2 text-xs text-slate-300 list-disc pl-4 font-medium">
                  {step.items.map((item, idx) => <li key={idx}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO: SOBRE O INSTRUTOR */}
      <section className="py-24 bg-[#061527]">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[340px] rounded-3xl overflow-hidden border border-slate-800 shadow-xl">
                <img src="/ricardo.png" alt="Ricardo Camargo" className="w-full h-[420px] object-cover object-top" />
              </div>
            </div>
            
            <div className="md:col-span-7">
              <div className="text-[#D4AF37] font-bold uppercase tracking-widest text-xs mb-2">Quem conduz o treinamento</div>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white mb-6">Ricardo Camargo</h2>
              <p className="text-slate-300 text-base leading-relaxed mb-6 font-medium">
                Contador, Controller e Consultor em Controladoria Estratégica com mais de 22 anos de bagagem prática atuando em indústrias e corporações de alta criticidade.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Especialista na estruturação e auditoria de estoques, precificação e apuração de custos complexos. Conduz diagnósticos que evitam distorções na DRE e geram informações seguras para a alta liderança.
              </p>
              <div className="grid grid-cols-2 gap-3 text-xs font-bold text-white">
                <div className="p-3 bg-[#0A1F35] rounded-xl border border-slate-800/80">✓ 22 anos de trincheira</div>
                <div className="p-3 bg-[#0A1F35] rounded-xl border border-slate-800/80">✓ Controller Industrial</div>
                <div className="p-3 bg-[#0A1F35] rounded-xl border border-slate-800/80">✓ Auditoria de Margens</div>
                <div className="p-3 bg-[#0A1F35] rounded-xl border border-slate-800/80">✓ Especialista em Custos</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO: OFERTA INTEGRADA */}
      <section className="py-24 bg-gradient-to-b from-[#061527] to-[#04101e]" id="investimento">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="border border-[#D4AF37]/30 rounded-[30px] p-8 md:p-12 bg-gradient-to-br from-[#0A1F35] to-[#061527] shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_top_right,rgba(37,211,102,0.3),transparent_40%)]"></div>
            
            <div className="grid md:grid-cols-12 gap-8 items-center relative z-10">
              <div className="md:col-span-5">
                <span className="text-slate-400 text-xs font-bold uppercase tracking-widest block mb-1">Acesso Exclusivo</span>
                <span className="text-[#F2D98A] text-xs font-extrabold uppercase tracking-widest block mb-4">Investimento Único</span>
                <div className="text-[#F2D98A] text-6xl md:text-7xl font-black tracking-tighter leading-none mb-1">R$197</div>
                <span className="text-slate-300 text-xs font-semibold block">ou em até 3x com juros no cartão</span>
              </div>

              <div className="md:col-span-7 border-t md:border-t-0 md:border-l border-slate-800 pt-6 md:pt-0 md:pl-8 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold text-slate-200">
                  <p className="flex items-center gap-2">✓ 3 encontros ao vivo</p>
                  <p className="flex items-center gap-2">✓ Certificado digital</p>
                  <p className="flex items-center gap-2">✓ Plantão técnico ao vivo</p>
                  <p className="flex items-center gap-2">✓ Material de apoio incluso</p>
                  <p className="flex items-center gap-2">✓ Casos práticos reais</p>
                  <p className="flex items-center gap-2">✓ Abordagem sem enrolação</p>
                </div>
                
                <div className="pt-4">
                  <a href="https://wa.me/5512988079483?text=Ol%C3%A1%20Ricardo.%20Vi%20a%20landing%20page%20do%20workshop%20Dominando%20Estoque%2C%20Custos%20e%20os%20Impactos%20no%20DRE%20na%20Pr%C3%A1tica%20e%20quero%20garantir%20minha%20vaga." 
                     target="_blank" rel="noopener noreferrer"
                     className="w-full inline-flex items-center justify-center bg-[#D4AF37] text-black font-black py-4 rounded-xl text-sm uppercase tracking-wider hover:bg-white hover:scale-[1.02] transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                    🟢 Garantir Minha Vaga pelo WhatsApp
                  </a>
                  <p className="text-[10px] text-center text-slate-400 mt-2">Inscrição rápida e segura via contato direto com o instrutor.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO: FAQ */}
      <section className="py-24 bg-[#030b14]" id="faq">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-[#D4AF37] font-bold uppercase tracking-widest text-xs mb-2">Suporte e Dúvidas</div>
            <h2 className="text-3xl font-black text-white">Perguntas Frequentes</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {faqList.map((faq, i) => (
              <details key={i} className="group border border-slate-900 bg-[#061527]/30 rounded-xl p-4 transition-all duration-300 open:border-slate-800">
                <summary className="list-none cursor-pointer font-bold text-sm text-white flex justify-between items-center gap-4 select-none">
                  {faq.q}
                  <span className="text-[#D4AF37] font-mono text-lg transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="text-slate-400 text-xs leading-relaxed mt-3 pt-3 border-t border-slate-900/50">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CALL-TO-ACTION */}
      <section className="py-24 bg-gradient-to-r from-[#061527] to-[#040e1a] text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.15),transparent_60%)]"></div>
        <div className="container mx-auto px-4 relative z-10 max-w-3xl">
          <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight mb-4 leading-tight">
            Chega de operar no piloto automático. Desenvolva autoridade técnica real.
          </h2>
          <p className="text-slate-300 text-sm md:text-base font-medium mb-8 max-w-2xl mx-auto">
            Aprenda a analisar movimentações de estoque, rastrear inconsistências estruturais e blindar o fechamento de custos e DRE.
          </p>
          <a href="https://wa.me/5512988079483?text=Ol%C3%A1%20Ricardo.%20Vi%20a%20landing%20page%20do%20workshop%20Dominando%20Estoque%2C%20Custos%20e%20os%20Impactos%20no%20DRE%20na%20Pr%C3%A1tica%20e%20quero%20garantir%20minha%20vaga." 
             target="_blank" rel="noopener noreferrer"
             className="inline-flex items-center justify-center bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black px-10 py-4 rounded-xl text-sm uppercase tracking-wider hover:scale-105 transition-all shadow-[0_10px_25px_rgba(16,185,129,0.3)]">
            🟢 Falar com Ricardo no WhatsApp
          </a>
        </div>
      </section>

      {/* FOOTER PREMIUM */}
      <footer className="bg-[#030b14] text-slate-400 py-12 border-t border-slate-900">
        <div className="container mx-auto px-4 max-w-5xl flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-medium">
          <div className="flex items-center gap-3 text-white">
            <span className="font-serif text-[#D4AF37] text-2xl font-black tracking-tighter">RC</span>
            <span className="text-[10px] font-extrabold uppercase tracking-widest leading-tight text-[#F2D98A]">
              Controladoria<br />Estratégica
            </span>
          </div>
          <div className="text-center md:text-left text-slate-500">
            © {new Date().getFullYear()} RC Controladoria Estratégica. Todos os direitos reservados.
          </div>
          <div className="flex gap-4 font-mono text-slate-500">
            <a href="https://wa.me/5512988079483" className="hover:text-[#D4AF37] transition">WhatsApp</a>
            <span>|</span>
            <a href="#top" className="hover:text-[#D4AF37] transition">Voltar ao Topo</a>
          </div>
        </div>
      </footer>

      {/* BOTÃO FLUTUANTE FIXO WHATSAPP PARA TELAS MENORES */}
      <div className="fixed right-4 bottom-4 z-50 md:hidden left-4">
        <a href="https://wa.me/5512988079483?text=Ol%C3%A1%20Ricardo.%20Vi%20a%20landing%20page%20do%20workshop%20Dominando%20Estoque%2C%20Custos%20e%20os%20Impactos%20no%20DRE%20na%20Pr%C3%A1tica%20e%20quero%20garantir%20minha%20vaga." 
           target="_blank" rel="noopener noreferrer"
           className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black py-4 rounded-full text-xs uppercase tracking-widest shadow-xl flex items-center justify-center gap-2">
          🟢 Garantir Vaga pelo WhatsApp
        </a>
      </div>

    </main>
  );
}