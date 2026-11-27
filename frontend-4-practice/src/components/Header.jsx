function Header() {
  return (
    <header className="booking-header">
      <div className="logo"><span className="booking-logo-text">ÉLAIRE</span></div>
      <nav className="booking-nav-links">
        <div className="booking-nav-item active"><a href="#services">Услуги</a></div>
        <div className="booking-nav-item"><a href="#masters">Мастера</a></div>
        <div className="booking-nav-item"><a href="#reviews">Отзывы</a></div>
        <div className="booking-nav-item"><a href="#contacts">Контакты</a></div>
      </nav>
      <button className="booking-login-button" type="button"><span>Войти</span></button>
    </header>
  );
}
export default Header;
