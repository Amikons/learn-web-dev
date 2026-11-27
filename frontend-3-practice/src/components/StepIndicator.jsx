function StepIndicator() {
  return (
    <div className="booking-step-indicator">
      <div className="booking-step done">
        <div className="booking-circle"><span>✓</span></div>
        <span className="booking-step-label light">Выбор услуги</span>
        <div className="booking-step-line" />
      </div>
      <div className="booking-step">
        <div className="booking-circle"><span>2</span></div>
        <span className="booking-step-label">Дата и время</span>
        <div className="booking-step-line" />
      </div>
      <div className="booking-step">
        <div className="booking-circle empty"><span>3</span></div>
        <span className="booking-step-label light">Подтверждение</span>
      </div>
    </div>
  );
}
export default StepIndicator;
