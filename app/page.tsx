import WaitlistForm from "./components/WaitlistForm";

export default function Home() {
  return (
    <main>
      <header className="top">
        <div className="wrap row">
          <span className="logo">
            <img src="/icons/icon-192.png" alt="" width={32} height={32} /> Manna Chat
          </span>
          <a className="link" href="#lista">Garantir meu lugar</a>
        </div>
      </header>

      {/* HERO — começa pela dor, não pela tecnologia */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Abre no fim de dezembro · comece 2027 na Palavra</p>
            <h1>Você ama a Deus. Só não consegue ler a Bíblia todo dia.</h1>
            <p className="lead">
              O Manna Chat te ajuda a <strong>ler, entender e viver a Palavra em 5 minutos por dia</strong> — e
              responde na hora quando você não entende um texto ou quando a vida aperta.
            </p>
            <a className="btn" href="#lista">Quero começar 2027 com a Bíblia</a>
            <p className="muted small">Grátis para começar. Os 100 primeiros garantem preço de fundador para sempre.</p>
          </div>

          <div className="phone" aria-label="Exemplo de conversa no Manna Chat">
            <div className="bubble me">
              Não consigo perdoar meu pai. A Bíblia diz que eu tenho que perdoar mesmo assim?
            </div>
            <div className="bubble bot">
              Sinto muito que isso doa tanto. A Bíblia é honesta: Jesus pede um perdão sem limite de vezes{" "}
              <span className="ref">Mateus 18:21-22</span>, e esse perdão nasce de quem já foi perdoado por Deus{" "}
              <span className="ref">Efésios 4:32</span>.
              <br />
              <br />
              Mas perdoar não é fingir que não doeu, nem é obrigação de confiar de novo amanhã. É entregar a
              justiça nas mãos de Deus <span className="ref">Romanos 12:19</span> — muitas vezes, aos poucos.
              <br />
              <br />
              Quer fazer uma oração curta comigo sobre isso?
            </div>
            <div className="bubble me">Quero 🙏</div>
          </div>
        </div>
      </section>

      {/* IDENTIFICAÇÃO */}
      <section className="wrap pain">
        <h2>Se você já...</h2>
        <ul className="checks">
          <li>começou a ler Gênesis em janeiro e parou em Levítico</li>
          <li>leu um capítulo inteiro e fechou a Bíblia sem entender nada</li>
          <li>teve uma dúvida que ficou com vergonha de perguntar na igreja</li>
          <li>estava ansioso de madrugada sem ninguém para ligar</li>
          <li>sente que esfriou com Deus e não sabe por onde recomeçar</li>
        </ul>
        <p className="punch">
          ...você não está sozinho. O problema não é falta de fé. <strong>É falta de um caminho.</strong>
        </p>
      </section>

      {/* COMO FUNCIONA */}
      <section className="wrap how">
        <h2>Como o Manna Chat te ajuda</h2>
        <div className="steps">
          <div className="step">
            <span className="num">1</span>
            <h3>O Maná do dia chega no seu celular</h3>
            <p>
              No horário que você escolher: um trecho curto, explicado em linguagem simples — quem escreveu, para
              quem e o que isso muda na sua vida hoje — e uma oração para fechar. 5 minutos.
            </p>
          </div>
          <div className="step">
            <span className="num">2</span>
            <h3>Não entendeu? Pergunte. Sem julgamento.</h3>
            <p>
              Qualquer dúvida, a qualquer hora, quantas vezes precisar. Cada resposta mostra em que trechos da
              Bíblia se baseia, com um toque para você ler no contexto e conferir.
            </p>
          </div>
          <div className="step">
            <span className="num">3</span>
            <h3>A vida apertou? Toque no que você sente.</h3>
            <p>
              Ansiedade, luto, medo, briga em casa, gratidão. Você recebe a Palavra e uma oração para aquele
              momento — não um sermão genérico.
            </p>
          </div>
          <div className="step">
            <span className="num">4</span>
            <h3>Veja sua constância crescer</h3>
            <p>
              O plano &quot;Bíblia em 2027&quot; marca seus dias seguidos. Quem segue um plano tem muito mais chance
              de chegar ao fim — e é mais fácil quando alguém te acompanha.
            </p>
          </div>
        </div>
      </section>

      {/* CONFIANÇA — responde a desconfiança com IA */}
      <section className="wrap trust">
        <h2>Por que não é &quot;só mais um app de IA&quot;</h2>
        <div className="grid2">
          <div className="feature">
            <h3>A Bíblia fala primeiro</h3>
            <p>
              As respostas partem do texto bíblico, não de opinião da internet. E sempre mostram onde está escrito,
              para você conferir.
            </p>
          </div>
          <div className="feature">
            <h3>Feito por um pastor</h3>
            <p>
              Criado por um pastor e desenvolvedor brasileiro. Os devocionais diários são revisados antes de chegar
              até você.
            </p>
          </div>
          <div className="feature">
            <h3>Te aproxima da igreja</h3>
            <p>
              Em temas que dividem denominações, mostramos as principais visões e sugerimos conversar com seu
              pastor. O Manna Chat é apoio, não substituto.
            </p>
          </div>
          <div className="feature">
            <h3>Sem pegadinha</h3>
            <p>
              Devocional diário sempre grátis. Aviso antes de qualquer cobrança e cancelamento em 1 clique. Suas
              conversas são privadas.
            </p>
          </div>
        </div>
      </section>

      {/* OFERTA */}
      <section className="wrap offer">
        <div className="offer-box">
          <p className="eyebrow">Oferta de fundador · só para os 100 primeiros da lista</p>
          <h2>R$ 59 por ano. Para sempre.</h2>
          <p>
            O preço normal do plano completo será R$ 99 por ano. Quem entrar agora na lista garante o valor de
            fundador enquanto for assinante. Entrar na lista é grátis e não pede cartão.
          </p>
          <a className="btn" href="#lista">Garantir meu lugar de fundador</a>
        </div>
      </section>

      {/* PERGUNTAS */}
      <section className="wrap faq">
        <h2>Perguntas frequentes</h2>
        <details>
          <summary>É de qual igreja ou denominação?</summary>
          <p>
            De nenhuma específica. O Manna Chat segue o que é comum à fé cristã e, quando um assunto divide as
            igrejas, mostra as principais visões com os textos de cada uma e sugere conversar com seu pastor.
          </p>
        </details>
        <details>
          <summary>Vocês usam inteligência artificial? E se ela errar?</summary>
          <p>
            Sim, a IA ajuda a explicar e a responder suas perguntas. Por isso toda resposta mostra os trechos da
            Bíblia em que se baseia, para você conferir no contexto. Os devocionais diários passam por revisão
            humana antes de serem enviados.
          </p>
        </details>
        <details>
          <summary>Substitui a igreja ou o pastor?</summary>
          <p>
            Não. É um apoio para o seu dia a dia com Deus. Em momentos de crise, ele sempre vai te incentivar a
            procurar sua igreja, sua família e, se for o caso, ajuda profissional.
          </p>
        </details>
        <details>
          <summary>Quanto vai custar?</summary>
          <p>
            Começar é grátis, e o Maná do dia é sempre gratuito. O plano completo (perguntas ilimitadas, planos
            temáticos e histórico) custará R$ 99 por ano — ou R$ 59 por ano para os 100 fundadores.
          </p>
        </details>
        <details>
          <summary>Quando abre? Preciso baixar alguma coisa?</summary>
          <p>
            Abre no fim de dezembro, a tempo de começar o plano de leitura no dia 1º de janeiro. Funciona direto
            no navegador do celular e você pode adicionar à tela inicial como um app. Quem está na lista recebe
            o aviso primeiro.
          </p>
        </details>
      </section>

      <section id="lista" className="wrap signup">
        <h2>Comece 2027 perto da Palavra</h2>
        <p className="lead">
          Entre na lista. Avisamos você pelo WhatsApp ou e-mail no dia da abertura — e os 100 primeiros garantem o
          preço de fundador.
        </p>
        <WaitlistForm />
      </section>

      <footer className="wrap foot">
        <p>© {new Date().getFullYear()} Manna Chat · Brasília, Brasil</p>
        <p className="muted small">
          O Manna Chat não substitui sua igreja, seu pastor ou um profissional de saúde. Se você está em sofrimento,
          ligue 188 (CVV, gratuito, 24h).
        </p>
      </footer>
    </main>
  );
}
