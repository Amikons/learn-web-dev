function Footer() {
  return (
    <footer className="booking-footer">
      <div className="booking-footer-top">
        <div className="booking-footer-brand">
          <span className="brand-name">ÉLAIRE</span>
          <span className="brand-desc">Пространство красоты и гармонии в самом сердце города. Дарим моменты заботы о себе и подчеркиваем вашу уникальность.</span>
        </div>
        <div className="booking-footer-links-row">
          <div className="booking-links-col" style={{ width: 147 }}>
            <span className="col-title">Услуги</span>
            <a href="#hair">Стрижки &amp; Укладки</a>
            <a href="#nails">Маникюр &amp; Педикюр</a>
            <a href="#spa">Спа &amp; Массаж</a>
          </div>
          <div className="booking-links-col" style={{ width: 188 }}>
            <span className="col-title">Контакты</span>
            <a href="tel:+74951234567">+7 (495) 123-45-67</a>
            <a href="#address">ул. Пречистенка, 12, Москва</a>
            <a href="#hours">ежедневно: 10:00 - 22:00</a>
          </div>
        </div>
      </div>
      <div className="booking-footer-line" />
      <div className="booking-footer-bottom">
        <span className="copy">© 2026 ÉLAIRE Beauty &amp; Wellness. Все права защищены.</span>
        <span className="legal">Политика конфиденциальности • Публичная оферта</span>
      </div>
    </footer>
  );
}
export default Footer;
