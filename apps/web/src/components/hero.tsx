const achievements = [
  { icon: "⚔️", title: "Primeiro PR", detail: "+80 XP" },
  { icon: "🧭", title: "7 dias criando", detail: "Sequência ativa" },
  { icon: "🏰", title: "Projeto épico", detail: "10 colaboradores" }
];

export function Hero() {
  return (
    <main>
      <nav className="nav" aria-label="Navegação principal">
        <a className="brand" href="#">CommitQuest</a>
        <a className="ghost-button" href="#preview">Ver demonstração</a>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Seu código. Sua aventura.</span>
          <h1>Transforme contribuições em uma jornada lendária.</h1>
          <p>
            Explore seus repositórios como mundos, complete missões e mostre
            sua evolução como desenvolvedor.
          </p>
          <div className="actions">
            <button type="button">Entrar com GitHub</button>
            <a href="#how">Como funciona</a>
          </div>
          <small>Prévia do produto — OAuth chega no próximo incremento.</small>
        </div>

        <section className="player-card" id="preview" aria-label="Prévia do jogador">
          <div className="card-glow" />
          <header>
            <div className="avatar" aria-hidden="true">🧙</div>
            <div>
              <span>Aventureiro</span>
              <h2>@octocat</h2>
            </div>
            <strong>Nível 12</strong>
          </header>
          <div className="experience">
            <div><span>2.840 XP</span><span>3.600 XP</span></div>
            <progress value="2840" max="3600">79%</progress>
          </div>
          <div className="stats">
            <div><strong>128</strong><span>Commits</span></div>
            <div><strong>24</strong><span>Missões</span></div>
            <div><strong>7</strong><span>Sequência</span></div>
          </div>
          <h3>Conquistas recentes</h3>
          <ul>
            {achievements.map((achievement) => (
              <li key={achievement.title}>
                <i>{achievement.icon}</i>
                <span><strong>{achievement.title}</strong>{achievement.detail}</span>
              </li>
            ))}
          </ul>
        </section>
      </section>

      <section className="how" id="how">
        <span>01 — Conecte</span>
        <span>02 — Contribua</span>
        <span>03 — Evolua</span>
      </section>
    </main>
  );
}
