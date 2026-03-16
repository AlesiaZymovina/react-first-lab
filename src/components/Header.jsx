function Header() {
  return (
    <header className="header">
      <div className="logo">React Project</div>
      <nav className="nav">
        <a href="#">Головна</a>
        <a href="#">Про проєкт</a>
        <a href="#">Контакти</a>
      </nav>
      <button className="header-btn">Почати</button>
    </header>
  );
}

export default Header;