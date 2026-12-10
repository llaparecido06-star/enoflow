import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import enoflowLogo from "@/assets/enoflow-logo-v2.png";
import ContactForm from "@/components/landing/ContactForm";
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

const winery = [
  ["Contatos", "Cada visitante com histórico, etapa de venda e responsável."],
  ["Vinhos", "Quais rótulos recebem as melhores notas, e de quem."],
  ["Pontos de captura", "Qual QR code traz mais gente: mesa, loja ou degustação."],
  ["Estoque e vouchers", "O que foi pedido, separado e retirado."],
  ["Reservas e eventos", "Agenda de visitas e confirmações em um só lugar."],
  ["Fidelidade", "Pontos e recompensas para quem volta."],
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
          <img src={enoflowLogo} alt="EnoFlow" />
        </Link>
        <div className="lp-nav-links">
          <a href="#visita">A visita</a>
          <a href="#vinicola">Para a vinícola</a>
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

        <section id="vinicola" className="lp-ledger">
          <div>
            <h2>O que a sua equipe enxerga</h2>
            <p>Um painel para dono, gerente e atendentes, cada um com o seu acesso.</p>
          </div>
          <dl>
            {winery.map(([term, desc]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{desc}</dd>
              </div>
            ))}
          </dl>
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
