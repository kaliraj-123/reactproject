function Footer() {
  return (
    <footer>

      <div className="company">
        <img src="news.png" width="60" height="60" alt="" />
        <h2>Instant News</h2>
      </div>

      <h3>Created By</h3>

      <div className="address">
        <p>
          This website was created by Kaliraj M,
          a B.Tech Information Technology student
          at Nehru Institute of Engineering and
          Technology (NIET), Coimbatore.
        </p>
      </div>

      <h3>Follow Us</h3>

      <div className="footer-column">

        <a href="#">
          <img src="instagram.jpg" width="60" height="60" alt="" />
        </a>

        <a href="#">
          <img src="linkdin.jpg" width="60" height="60" alt="" />
        </a>

        <a href="#">
          <img src="twitter.webp" width="60" height="60" alt="" />
        </a>

        <a
          href="https://www.youtube.com/@KaliMik-c1r"
          target="_blank"
          rel="noreferrer"
        >
          <img src="facebook.png" width="60" height="60" alt="" />
        </a>

        <a
          href="https://whatsapp.com/channel/0029VbDCV5I89inqCfLnIM03"
          target="_blank"
          rel="noreferrer"
        >
          <img src="whatsapp.png" width="60" height="60" alt="" />
        </a>

      </div>

    </footer>
  );
}

export default Footer;