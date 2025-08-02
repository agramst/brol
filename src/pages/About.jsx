function About() {
  return (
    <div>
      <h1>Om oss</h1>

      <section>
        <h2>Arbeidsmiljø</h2>
        <img
          src="https://picsum.photos/800/300?work"
          alt="Arbeidsmiljø"
          style={{ width: '100%', maxWidth: '800px' }}
        />
      </section>

      <section>
        <h2>Våre verdier og team</h2>
        <p>Vi jobber tett sammen for å levere kreative og effektive løsninger.</p>
      </section>

      <section style={{ display: 'flex', gap: '2rem' }}>
        <div>
          <img src="https://picsum.photos/150?face1" alt="Tor-Magnus" />
          <h3>Tor-Magnus</h3>
          <p>Designer og fotograf. Lidenskap for visuell kommunikasjon.</p>
        </div>

        <div>
          <img src="https://picsum.photos/150?face2" alt="Andreas" />
          <h3>Andreas</h3>
          <p>Utvikler og spesialist på digitale løsninger.</p>
        </div>
      </section>
    </div>
  );
}

export default About;
