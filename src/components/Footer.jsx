import '../styles/Footer.css';

/*************  ✨ Windsurf Command ⭐  *************/
/**
 * Footer-komponent med copyright og kontaktlenke.
 *
 * @returns {React.ReactElement} Footeren.
 */
/*******  e7199d4a-83cd-4427-a8c9-e4e61e1f48bd  *******/
function Footer() {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} Brøl Studio. All rights reserved.</p>
      <a href="/kontakt">Ta kontakt</a>
    </footer>
  );
}

export default Footer;
