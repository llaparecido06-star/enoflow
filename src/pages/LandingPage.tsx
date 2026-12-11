import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import Logo from "@/components/Logo";
import ContactForm from "@/components/landing/ContactForm";
import CrmShowcase from "@/components/landing/CrmShowcase";
import "./landing.css";

const Bottle3D = lazy(() => import("@/components/landing/Bottle3D"));

const WHATSAPP = "https://wa.me/5511983580664?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20o%20EnoFlow";

const visit = [
  {
    title: "Lê o QR code",
    desc: "Na mesa, no balcão ou na sala de degustação. Abre no navegador, sem baixar aplicativo.",
  },
  {
    title: "Se apresenta",
    desc: "Nome e WhatsApp, com consentimento conforme a LGPD. O contato passa a ser seu.",
  },
  {
    title: "Degusta e avalia",
    desc: "Dá nota para acidez, corpo e doçura de cada vinho e recebe sugestões de harmonização.",
  },
  {
    title: "Leva para casa",
    desc: "Monta o carrinho no celular e gera um voucher para retirar na loja.",
  },
  {
    title: "Continua cliente",
    desc: "Sua equipe retoma a conversa sabendo o que ele provou, gostou e comprou.",
  },
];

const platform = [
  {
    title: "Para quem visita",
    items: [
      ["Sem aplicativo", "Abre pelo QR code, em português, inglês ou espanhol."],
      ["Degustação guiada", "Notas por vinho e um quiz que define o perfil de paladar."],
      ["Sommelier com IA", "Sugere vinhos e harmonizações com o cardápio."],
      ["Loja no celular", "Carrinho, voucher e retirada no balcão."],
      ["Fidelidade e indicação", "Pontos, níveis, recompensas e convite para amigos."],
    ],
  },
  {
    title: "No dia a dia",
    items: [
      ["Check-in", "Cadastra o visitante e emite o voucher em poucos toques."],
      ["Separação de pedidos", "A loja é avisada do que precisa separar."],
      ["Reservas e eventos", "Horários, vagas e confirmação de presença."],
      ["Catálogo", "Vinhos, pacotes de degustação e cardápio, com ficha em PDF."],
      ["Estoque", "Saldo e movimentações por rótulo."],
    ],
  },
  {
    title: "Para quem decide",
    items: [
      ["Dashboard", "Visitantes, conversão, vendas e perfil do público."],
      ["Retorno por QR code", "Qual ponto traz mais gente: mesa, loja ou degustação."],
      ["Avaliações e NPS", "Leia, responda e acompanhe a nota da experiência."],
      ["Equipe", "Acesso por função, desempenho de cada atendente e auditoria."],
      ["Financeiro e relatórios", "Transações, resumo do mês e relatório em PDF."],
    ],
  },
];

const custom = [
  ["Vinícolas", "Reservas, clube de assinatura e venda direta do jeito que a sua casa trabalha."],
  ["Importadores", "Conciliação da base de importação e controle de rótulos sem planilha solta."],
  ["Distribuidores", "Painel de vendas por canal, cliente e região."],
];

export default function LandingPage() {
  const reduced = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.8, ease: [0.2, 0.7, 0.2, 1] as const },
  });

  return (
    <div className="lp">
      <nav className="lp-nav">
        <Link to="/" className="lp-logo">
          <Logo />
        </Link>
        <div className="lp-nav-links">
          <a href="#visita">A visita</a>
          <a href="#crm">CRM</a>
          <a href="#vinicola">Recursos</a>
          <a href="#sob-medida">Sob medida</a>
          <a href="#contact">Contato</a>
        </div>
        <Link to="/admin/login" className="lp-button lp-button-line">Área do cliente</Link>
      </nav>

      <main>
        <div className="lp-cellar">
          <div className="lp-stage">
            <div className="lp-stage-pin">
              <Suspense fallback={null}>
                <Bottle3D />
              </Suspense>
            </div>
          </div>

          <header className="lp-hero" data-bottle-step>
            <motion.h1 {...rise(0.1)}>A visita acaba. O cliente fica.</motion.h1>
            <motion.p {...rise(0.25)}>
              O visitante lê um QR code, degusta com o celular na mão e compra com voucher. Sua vinícola fica com o
              contato, o gosto e o histórico dele.
            </motion.p>
            <motion.div className="lp-actions" {...rise(0.4)}>
              <a href="#contact" className="lp-button lp-button-gold">Pedir demonstração</a>
              <a href="#visita" className="lp-button lp-button-line">Ver como funciona</a>
            </motion.div>
          </header>

          <section id="visita" aria-labelledby="visita-titulo">
            <h2 id="visita-titulo" className="sr-only">Como é a visita</h2>
            <ol>
              {visit.map((step, i) => (
                <li key={step.title} className="lp-step" data-bottle-step>
                  <motion.div
                    initial={reduced ? false : { opacity: 0.15 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ amount: 0.8 }}
                    transition={{ duration: 0.5 }}
                  >
                    <span className="lp-step-number">{i + 1}</span>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </motion.div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <CrmShowcase />

        <section id="vinicola" className="lp-ledger">
          <h2>Tudo em um só sistema</h2>
          <div className="lp-groups">
            {platform.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <dl>
                  {group.items.map(([term, desc]) => (
                    <div key={term}>
                      <dt>{term}</dt>
                      <dd>{desc}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </section>

        <section id="sob-medida" className="lp-custom">
          <h2>Sua operação pede outra coisa?</h2>
          <p>Criamos ferramentas sob medida para quem vive de vinho.</p>
          <ul>
            {custom.map(([who, what]) => (
              <li key={who}>
                <h3>{who}</h3>
                <p>{what}</p>
              </li>
            ))}
          </ul>
          <div className="lp-custom-foot">
            <a href="#contact" className="lp-button lp-button-gold">Contar o meu caso</a>
            <span>Um serviço da Cinzel Studio, que faz o EnoFlow.</span>
          </div>
        </section>

        <section id="contact" className="lp-contact">
          <div>
            <h2>Vamos abrir uma garrafa?</h2>
            <p>Mostramos o EnoFlow funcionando com os vinhos da sua vinícola, ou ouvimos o que você precisa criar.</p>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="lp-button lp-button-gold">
              <MessageCircle className="h-4 w-4" aria-hidden />
              Falar pelo WhatsApp
            </a>
          </div>
          <div className="lp-form">
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <ul>
          <li><Mail className="h-4 w-4" aria-hidden /> lucas.lima@idealbi.com.br</li>
          <li><MessageCircle className="h-4 w-4" aria-hidden /> (11) 98358-0664</li>
          <li><MapPin className="h-4 w-4" aria-hidden /> Rua Mazel, 234, Cotia, SP</li>
        </ul>
        <p>
          © {new Date().getFullYear()} EnoFlow. <Link to="/privacidade">Política de privacidade</Link>
        </p>
      </footer>
    </div>
  );
}
