export default function Contato() {
  return `
    <section class="grid-span-12" aria-labelledby="contato-title">
      <h1 id="contato-title" class="section-title">Fale comigo</h1>
      <div class="card">
        <form id="spa-contact-form" class="form" novalidate>
          <label for="spa-name">Nome</label>
          <input id="spa-name" name="name" type="text" required minlength="2">

          <label for="spa-email">Email</label>
          <input id="spa-email" name="email" type="email" required>

          <label for="spa-message">Mensagem</label>
          <textarea id="spa-message" name="message" rows="4" required></textarea>

          <div class="form-actions">
            <button class="btn" type="submit">Enviar</button>
            <button class="btn btn-outline" type="reset">Limpar</button>
          </div>
        </form>
      </div>
    </section>
  `;
}
