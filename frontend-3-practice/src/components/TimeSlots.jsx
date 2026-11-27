function TimeSlots({ slots, selectedTime, onTimeClick }) {
  return (
    <section className="time-box">
      <span className="time-title">Доступное время</span>
      <div className="time-grid">
        {slots.length === 0 ? (
          <div className="empty-slots">В этот день нет доступного времени</div>
        ) : slots.map((slot) => (
          <button
            type="button"
            key={slot.time}
            className={`time-slot${!slot.available ? " unavailable" : ""}${selectedTime === slot.time && slot.available ? " selected" : ""}`}
            disabled={!slot.available}
            onClick={() => onTimeClick(slot.time)}
          >{slot.time}</button>
        ))}
      </div>
    </section>
  );
}
export default TimeSlots;
