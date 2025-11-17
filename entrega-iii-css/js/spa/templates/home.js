export default function Home() {
  return `
    <section class="hero card grid-span-12" aria-labelledby="home-title">
      <div class="hero-content">
        <h1 id="home-title" class="title">Olá — sou desenvolvedor(a)</h1>
        <p class="lead">Transformo ideias em interfaces responsivas, acessíveis e bonitas.</p>
        <div class="actions">
          <a class="btn" href="#projetos">Ver projetos</a>
          <a class="btn btn-secondary" href="#contato">Entrar em contato</a>
        </div>
      </div>
      <div class="hero-illustration" aria-hidden="true">
        <img src="img/hero-placeholder.png" alt="Ilustração" />
      </div>
    </section>

    <section class="grid-span-8">
      <h2 class="section-title">Projetos recentes</h2>
      <div class="cards-grid">
        <article class="card project-card">
          <img src="img/project-1.jpg" alt="Projeto 1" class="card-media">
          <div class="card-body">
            <h3>Projeto 1</h3>
            <p>Descrição curta do projeto. Técnicas: HTML, CSS Grid, Flexbox.</p>
            <div class="card-footer">
              <span class="badge">Web</span>
              <a class="btn btn-sm" href="#">Ver</a>
            </div>
          </div>
        </article>

        <article class="card project-card">
          <img src="img/project-2.jpg" alt="Projeto 2" class="card-media">
          <div class="card-body">
            <h3>Projeto 2</h3>
            <p>Descrição curta do projeto. Técnicas: componente, acessibilidade.</p>
            <div class="card-footer">
              <span class="badge">UI/UX</span>
              <a class="btn btn-sm" href="#">Ver</a>
            </div>
          </div>
        </article>

      </div>
    </section>
  `;
}
