import WaitlistForm from "./components/WaitlistForm";

export default function Home() {
  return (
    <main>
      <header className="top">
        <div className="wrap row">
          <span className="logo">
            <img src="/icons/icon-192.png" alt="" width={32} height={32} /> Manna Chat
          </span>
          <a className="link" href="#lista">Entrar na lista</a>
        </div>
      </header>

      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Em breve · lista de espera aberta</p>
            <h1>Sua porção diária da Palavra — e alguém para conversar sobre ela.</h1>
            <p className="lead">
              Pergunte qualquer coisa à Bíblia e receba respostas com versículos de verdade. Um devocional por
              dia no seu celular. Orações para o que você está sentindo agora.
            </p>
            <a className="btn" href="#lista">Quero entrar na lista</a>
            <p className="muted small">Os 100 primeiros garantem o preço de fundador.</p>
          </div>

          <div className="phone" aria-label="Exemplo de conversa no Manna Chat">
            <div className="bubble me">O que a Bíblia diz sobre ansiedade?</div>
            <div className="bubble bot">
              A Bíblia não ignora a ansiedade. Paulo convida a levar tudo a Deus em oração, com gratidão, e
              promete uma paz que guarda o coração <span className="ref">Filipenses 4:6-7</span>. Pedro lembra
              que você pode lançar sobre Deus toda a sua preocupação, porque Ele cuida de você{" "}
              <span className="ref">1 Pedro 5:7</span>.
              <br />
              <br />
              Quer que eu monte uma oração curta para agora?
            </div>
            <div className="bubble me">Quero 🙏</div>
          </div>
        </div>
      </section>

      <section className="wrap features">
        <div className="feature">
          <h3>Pergunte à Bíblia</h3>
          <p>Dúvidas, momentos difíceis, decisões. Cada resposta cita os versículos, com link para ler o capítulo inteiro.</p>
        </div>
        <div className="feature">
          <h3>Maná do dia</h3>
          <p>Um versículo, uma reflexão curta e uma oração todo dia, no horário que você escolher.</p>
        </div>
        <div className="feature">
          <h3>Estou me sentindo...</h3>
          <p>Ansioso, triste, com medo, grato. Toque no que você sente e receba a Palavra para esse momento.</p>
        </div>
      </section>

      <section className="wrap promise">
        <h2>Sem pegadinha</h2>
        <ul>
          <li>Grátis para começar, com o devocional diário sempre gratuito.</li>
          <li>Aviso antes de qualquer cobrança e cancelamento em 1 clique.</li>
          <li>Suas conversas são privadas.</li>
          <li>Feito por um pastor e desenvolvedor brasileiro, com respostas que sempre apontam para a Escritura e para a sua igreja.</li>
        </ul>
      </section>

      <section id="lista" className="wrap signup">
        <h2>Entre na lista de espera</h2>
        <p className="lead">Avisamos você pelo WhatsApp ou e-mail no dia da abertura.</p>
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
