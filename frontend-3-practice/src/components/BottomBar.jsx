function BottomBar({ dateText, selectedTime, onNext }) {
  return (
    <div className="bottom-bar">
      <div className="selected-info">
        <span className="label">Выбранная дата и время:</span>
        <span className="value">{dateText} • {selectedTime || "время не выбрано"}</span>
      </div>
      <button className="booking-next-btn" type="button" onClick={onNext}>Далее</button>
    </div>
  );
}
export default BottomBar;
