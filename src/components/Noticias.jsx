export default function Noticias() {
  return (
    <section id="noticias" className="card p-4 mb-4">
      <h2>Noticias</h2>
      <div>
        <h3>Boric asegura que Gobierno de Venezuela está vinculado con el asesinato del exmilitar venezolano Ronald Ojeda</h3>
        <p>2025-09-01</p>
        <p>El presidente de Chile, Gabriel Boric, se refirió este miércoles al caso del exmilitar venezolano Ronald Ojeda y aseguró que “uno de los sospechosos de haber perpetrado el asesinato es el mismo régimen del dictador Nicolás Maduro”.</p>
        {/* Imagen con link */}
        <a href="https://media.cnn.com/api/v1/images/stellar/prod/2025-07-21t184611z-26649603-rc2h6faq5rnj-rtrmadp-3-chile-politics-1.JPG?q=w_1160,c_fill/f_webp" target="_blank" rel="noopener noreferrer">
          <img 
            src="https://media.cnn.com/api/v1/images/stellar/prod/2025-07-21t184611z-26649603-rc2h6faq5rnj-rtrmadp-3-chile-politics-1.JPG?q=w_1160,c_fill/f_webp" 
            alt="Noticia 1" 
            style={{ maxWidth: '50%', height: 'auto', marginTop: '10px' }} 
          />
        </a>

        <h3>¡Desierto Florido! El más árido del mundo se llena de flores en primavera</h3>
        <p>2025-07-30</p>
        <p>Por más extraño que parezca, el Desierto de Atacama, conocido por ser el más árido del mundo, se puede llenar con más de 200 tipos de flores en primavera, que cambian el paisaje y llenan de colores sus laderas, dunas y cerros. </p>
        {/* Otra imagen con link */}
        <a href="https://www.ejemplo.com/noticia2" target="_blank" rel="noopener noreferrer">
          <img 
            src="https://storage.googleapis.com/chile-travel-cdn/2021/07/Valle-de-Copiapo_4-1536x1024.jpg" 
            alt="Noticia 2" 
            style={{ maxWidth: '50%', height: 'auto', marginTop: '10px' }} 
          />
        </a>
      </div>
    </section>
  );
}
