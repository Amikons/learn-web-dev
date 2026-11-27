import { buildCalendarGrid, isDateSelectable, MONTHS_NOMINATIVE } from "../data/date";

function Calendar({ currentMonth, currentYear, today, selectedDate, onDayClick, onMonthChange }) {
  const weeks = buildCalendarGrid(currentYear, currentMonth);
  const weekdays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

  return (
    <section className="calendar-box">
      <div className="calendar-header">
        <span className="month-year">{MONTHS_NOMINATIVE[currentMonth]} {currentYear}</span>
        <div className="calendar-nav">
          <button type="button" className="calendar-nav-prev" aria-label="Предыдущий месяц" onClick={() => onMonthChange(-1)}>‹</button>
          <button type="button" className="calendar-nav-next" aria-label="Следующий месяц" onClick={() => onMonthChange(1)}>›</button>
        </div>
      </div>
      <div className="days-grid-container">
        <div className="days-labels">
          {weekdays.map((day) => <span key={day}>{day}</span>)}
        </div>
        <div className="grid-days">
          {weeks.map((week, weekIndex) => (
            <div className="week-row" key={weekIndex}>
              {week.map((cell, dayIndex) => {
                const selectable = !cell.otherMonth && isDateSelectable(cell.day, currentMonth, currentYear, today);
                const isToday = !cell.otherMonth && cell.day === today.day && currentMonth === today.month && currentYear === today.year;
                const isSelected = !cell.otherMonth && selectedDate.day === cell.day && selectedDate.month === currentMonth && selectedDate.year === currentYear;
                const classes = ["day-cell", cell.otherMonth && "other-month", isToday && "today", isSelected && "selected", !cell.otherMonth && !selectable && "disabled"].filter(Boolean).join(" ");
                return (
                  <button
                    type="button"
                    className={classes}
                    key={`${weekIndex}-${dayIndex}`}
                    disabled={!selectable}
                    onClick={() => onDayClick(cell.day)}
                  >{cell.day}</button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Calendar;
