import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import logoFeshoots from '../../data/logo-feshoots.png';

const PARAGRAPHS = [
  'Entre Linhas nasce de uma lembrança de infância e de uma inquietação sobre tudo aquilo que existe por trás das coisas que vemos, vestimos e desejamos.',
  'Sempre me interessei por trabalhos manuais. Quando criança, gostava de juntar peças, experimentar possibilidades e compreender como as coisas eram construídas. Meus pais incentivaram muito meus estudos, e minha formação passou por diferentes experiências, entre cursos, atividades artísticas e aprendizados que ampliaram minha maneira de olhar para o mundo.',
  'Por volta dos 18 anos, decidi abrir um brechó. Foi nesse período que comprei uma máquina de costura e aprendi o básico com meu pai. Entre as lembranças que guardo dessa experiência, essa é uma das mais valiosas: aprender com ele um ofício que, em sua própria história, também esteve relacionado ao trabalho e à possibilidade de construir autonomia. A costura chegou até mim como aprendizado, mas também como memória e afeto, algo repassado...',
  'Anos depois, ao me aproximar da fotografia e do audiovisual, comecei a perceber que aquilo que me interessava nas atividades manuais também estava presente no meu próprio trabalho: o processo de transformar uma ideia em algo que pudesse existir no mundo. Enquanto algumas pessoas contam histórias por meio de linhas, tecidos, cortes e acabamentos, eu conto histórias por meio de imagens. Foi desse encontro que surgiu o desejo de investigar a costura a partir do meu olhar como artista visual e fotógrafa.',
  'Quem são as pessoas responsáveis por construir as roupas que vestimos? Quem participa da criação das peças que compõem a imagem de nossos artistas favoritos, dos figurinos que dão vida a personagens e das produções de moda que atravessam nosso imaginário? O que conhecemos sobre suas trajetórias..',
  'Entre a ideia e a peça pronta, existe uma cadeia de decisões, técnicas e pessoas. Há mãos que cortam, ajustam, costuram e bordam; conhecimentos adquiridos ao longo de anos; experiências transmitidas entre gerações; e formas de trabalho que nem sempre recebem a mesma visibilidade atribuída ao produto final. É nesse intervalo que Entre Linhas se estabelece.',
  'Por meio da fotografia, a pesquisa busca aproximar o público das pessoas que trabalham com costura, registrando seus rostos, gestos, ambientes e processos. O interesse não está apenas na técnica ou no resultado material, mas também nas histórias que atravessam esse ofício: as relações familiares, as oportunidades de trabalho, a construção da autonomia, os saberes transmitidos e as transformações provocadas pelas novas gerações de criadores.',
  'A investigação propõe olhar para a roupa para além de sua aparência, de sua marca ou de seu valor comercial. Uma peça também é resultado de tempo, conhecimento e trabalho, vestimenta é algo político. Antes de chegar às vitrines, aos editoriais, aos palcos ou às telas, ela passa pelas mãos de pessoas cujas histórias raramente acompanham o produto até o consumidor. A fotografia, nesse contexto, torna-se uma forma de aproximação e documentação. Fotografar essas pessoas é também abrir espaço para que suas experiências sejam reconhecidas e para que o público possa refletir sobre as relações entre criação, produção, autoria e consumo.',
  'A pesquisa parte de uma memória pessoal, mas não se encerra nela. Ao revisitar a experiência de aprender costura com meu pai, encontro uma possibilidade de compreender como os saberes manuais atravessam o tempo e ganham novos significados. O que começou como uma lembrança afetiva se transforma em uma investigação sobre trabalho, cultura e as pessoas que participam da construção daquilo que admiramos.',
  'Entre Linhas é, portanto, uma pesquisa em desenvolvimento sobre as histórias que permanecem entre o processo e o resultado, entre quem cria e quem produz, entre aquilo que vemos e aquilo que quase nunca nos é apresentado. Um convite a olhar de perto, escutar e reconhecer as pessoas que dão forma às nossas imagens, às nossas roupas e aos nossos desejos.',
];

export default function EntrelinhasLetter({ open, onClose }) {
  const [unsealed, setUnsealed] = useState(false);

  const handleClose = () => {
    setUnsealed(false);
    onClose();
  };

  return (
    <AnimatePresence onExitComplete={() => setUnsealed(false)}>
      {open && (
        <motion.div
          key="entrelinhas-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="letter-backdrop"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-label="Entrelinhas — Carta aberta"
        >
          {/* Botão discreto para fechar no canto superior */}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Fechar carta"
            className="letter-close-top"
          >
            Fechar <X size={15} />
          </button>

          <AnimatePresence mode="wait">
            {!unsealed ? (
              /* ETAPA 1: ENVELOPE FECHADO COM SELO DE CERA */
              <motion.div
                key="closed-envelope"
                initial={{ opacity: 0, y: 28, rotate: -3.5, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, rotate: -2, scale: 1 }}
                exit={{
                  opacity: 0,
                  y: -26,
                  rotate: 0,
                  scale: 1.04,
                  filter: 'blur(4px)',
                }}
                whileHover={{ rotate: 0, scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="envelope-wrapper"
                onClick={(e) => {
                  e.stopPropagation();
                  setUnsealed(true);
                }}
              >
                <div className="envelope-body">
                  {/* Textura de papel e costura nas bordas */}
                  <div className="envelope-stitch" />

                  {/* Dobras inferiores e laterais do envelope */}
                  <div className="envelope-pocket-left" />
                  <div className="envelope-pocket-right" />
                  <div className="envelope-pocket-bottom" />

                  {/* Aba superior triangular */}
                  <div className="envelope-flap" />

                  {/* Remetente sutil no canto */}
                  <div className="envelope-stamp">
                    <span>SÃO PAULO · BR</span>
                    <strong>ENTRELINHAS</strong>
                  </div>

                  {/* Selo de cera central clicável */}
                  <button
                    type="button"
                    className="wax-seal"
                    onClick={(e) => {
                      e.stopPropagation();
                      setUnsealed(true);
                    }}
                    aria-label="Abrir carta Entre Linhas"
                  >
                    <span className="wax-seal-ring">
                      <span className="wax-seal-monogram">EL</span>
                    </span>
                  </button>

                  <span className="envelope-hint">
                    Clique no selo para abrir a carta
                  </span>
                </div>
              </motion.div>
            ) : (
              /* ETAPA 2: FOLHA DA CARTA ABERTA COM O TEXTO COMPLETO */
              <motion.article
                key="opened-letter"
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.97 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="letter-sheet"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="letter-sheet-stitch" />

                <header className="letter-sheet-header">
                  <img
                    src={logoFeshoots}
                    alt="Feshoots"
                    className="letter-sheet-logo"
                  />
                  <span className="letter-sheet-meta">
                    CARTA ABERTA · PESQUISA VISUAL
                  </span>
                </header>

                <div className="letter-sheet-heading">
                  <span className="letter-sheet-kicker">01 / MANIFESTO</span>
                  <h1>Entrelinhas</h1>
                </div>

                <div className="letter-sheet-scroll">
                  {PARAGRAPHS.map((text, index) => (
                    <p key={index}>{text}</p>
                  ))}
                </div>

                <footer className="letter-sheet-footer">
                  <div className="letter-sheet-signature">
                    <strong>Fernanda Opitacio</strong>
                    <span>Fotografia &amp; Direção Criativa</span>
                  </div>

                  <button
                    type="button"
                    className="letter-sheet-cta"
                    onClick={handleClose}
                  >
                    Explorar registros <ArrowUpRight size={14} />
                  </button>
                </footer>
              </motion.article>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}