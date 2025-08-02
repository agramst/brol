function Contact() {
  return (
    <div>
      <h1>Kontakt oss</h1>

      <section>
        <p>Send oss gjerne en melding via skjemaet under.</p>
        <img
          src="https://placehold.co/600x200?text=Kontakt+Illustrasjon"
          alt="Kontakt illustrasjon"
          style={{ marginBottom: '1rem' }}
        />

        <form>
          <div>
            <label>Navn:</label>
            <input type="text" name="name" />
          </div>

          <div>
            <label>E-post:</label>
            <input type="email" name="email" />
          </div>

          <div>
            <label>Melding:</label>
            <textarea name="message" rows="5" />
          </div>

          <button type="submit">Send</button>
        </form>
      </section>
    </div>
  );
}

export default Contact;
