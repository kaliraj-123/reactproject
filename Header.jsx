function Header({ name }) {
  return (
    <nav>
      <div className="logo">
        <img src="news.png" alt="Logo" width="80" height="80" />
      </div>

      <h2>{name}</h2>

      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Login</a></li>
      </ul>
    </nav>
  );
}

export default Header;