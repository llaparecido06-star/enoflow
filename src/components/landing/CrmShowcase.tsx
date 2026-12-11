import { useEffect, useRef, useState } from "react";
import { LayoutGroup, motion, useInView, useReducedMotion } from "framer-motion";

/** Etapas reais do funil (PipelineBoard); o visitante é um exemplo fictício. */
const stages = [
  { name: "Novo", event: "Leu o QR code na degustação e deixou nome e WhatsApp." },
  { name: "Contatado", event: "No dia seguinte, a equipe agradece a visita pelo WhatsApp." },
  { name: "Qualificado", event: "A ficha mostra que ela deu nota alta aos espumantes." },
  { name: "Convertido", event: "Comprou de novo, com voucher validado na loja." },
];

const others = [["Rafael M.", "Carla T."], ["João P."], ["Beatriz S."], ["Diego A."]];

const features = [
  ["Ficha do cliente", "Visitas, vinhos avaliados, compras, notas e tarefas numa linha do tempo."],
  ["Mensagens no WhatsApp", "Modelos prontos, envio em lote e agendamento. Sua equipe confere e envia."],
  ["Pós-venda", "Acompanhamento de 1 e 15 dias depois da visita, sem ninguém esquecido."],
  ["Tarefas e calendário", "Quem liga para quem, e quando."],
  ["Segmentos", "Filtre por perfil, interesse ou etapa e salve o grupo."],
  ["Distribuição entre vendedores", "Fila automática para cada contato novo ter um responsável."],
];

export default function CrmShowcase() {
  const board = useRef<HTMLDivElement>(null);
  const visible = useInView(board, { amount: 0.5 });
  const reduced = useReducedMotion();
  const [stage, setStage] = useState(0);
  const [touched, setTouched] = useState(false);

  // Avança sozinho até a pessoa escolher uma etapa.
  useEffect(() => {
    if (!visible || touched || reduced) return;
    const id = setInterval(() => setStage((s) => (s + 1) % stages.length), 2600);
    return () => clearInterval(id);
  }, [visible, touched, reduced]);

  return (
    <section id="crm" className="lp-crm">
      <h2>O CRM que começa na taça</h2>
      <p className="lp-lead">
        Cada visitante entra no funil sozinho, já com o que provou e gostou. Escolha uma etapa para acompanhar um
        exemplo.
      </p>

      <div ref={board} className="lp-board">
        <LayoutGroup>
          {stages.map((s, i) => (
            <div key={s.name} className="lp-column">
              <button
                type="button"
                aria-pressed={stage === i}
                onClick={() => {
                  setStage(i);
                  setTouched(true);
                }}
              >
                {s.name}
              </button>
              {stage === i && (
                <motion.div layoutId="lead" className="lp-lead-card lp-lead-active" transition={{ duration: 0.6 }}>
                  Marina Costa
                </motion.div>
              )}
              {others[i].map((name) => (
                <motion.div layout="position" key={name} className="lp-lead-card">
                  {name}
                </motion.div>
              ))}
            </div>
          ))}
        </LayoutGroup>
      </div>
      <p className="lp-event" aria-live={touched ? "polite" : "off"}>{stages[stage].event}</p>

      <dl className="lp-crm-features">
        {features.map(([term, desc]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{desc}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
