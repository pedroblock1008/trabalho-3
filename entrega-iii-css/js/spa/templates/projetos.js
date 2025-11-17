export default function Projetos() {
  return `
    <section class="grid-span-12" aria-labelledby="proj-title">
      <h1 id="proj-title" class="section-title">Todos os projetos</h1>
      <div class="cards-grid">
        <article class="card project-card">
          <img src="img/project-1.jpg" alt="Projeto 1" class="card-media">
          <div class="card-body">
            <h3>Projeto 1</h3>
            <p>Descrição detalhada do projeto.</p>
            <div class="card-footer">
              <span class="badge">Web</span>
              <a class="btn btn-sm" href="#">Ver</a>
            </div>
          </div>
        </article>
      </div>
    </section>
  `;
}
