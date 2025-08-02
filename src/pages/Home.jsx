function Home() {
  return (
    <div>
      <header>
        <img
          src="https://placehold.co/200x80?text=Brøl+Logo"
          alt="Logo"
        />
      </header>

      <section>
        <h2>Showcase-seksjon</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <img src="https://picsum.photos/300/200?1" alt="Prosjekt 1" />
          <img src="https://picsum.photos/300/200?2" alt="Prosjekt 2" />
          <img src="https://picsum.photos/300/200?3" alt="Prosjekt 3" />
        </div>
      </section>

      <section>
        <h2>Oversikt over tjenester</h2>
        <ul>
          <li>Digitalt design</li>
          <li>Foto/film</li>
          <li>Nettløsninger</li>
        </ul>
      </section>

      <section>
        <h2>Om virksomheten</h2>
        <p>Kort introduksjonstekst om hvem vi er og hva vi gjør.</p>
      </section>

      <footer>
        <h3>Kontaktinformasjon</h3>
        <p>E-post: kontakt@broel.no</p>
        <a href="/kontakt">Gå til kontaktskjema</a>
      </footer>
    </div>
  );
}

export default Home;
