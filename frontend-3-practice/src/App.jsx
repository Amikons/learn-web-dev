import { useState } from "react";
import Header from "./components/Header";
import StepIndicator from "./components/StepIndicator";
import Calendar from "./components/Calendar";
import TimeSlots from "./components/TimeSlots";
import BottomBar from "./components/BottomBar";
import Footer from "./components/Footer";
import { DAYS_OF_WEEK, MONTHS_GENITIVE } from "./data/date";
import { getSlotsForDay, SERVER_DATA } from "./data/slots";
import "./styles/booking.css";

function App() {
  const today = SERVER_DATA.today;
  const [currentMonth, setCurrentMonth] = useState(today.month);
  const [currentYear, setCurrentYear] = useState(today.year);
  const [selectedDate, setSelectedDate] = useState({ ...today });
  const [selectedTime, setSelectedTime] = useState(null);
  const [slots, setSlots] = useState(SERVER_DATA.slots);

  function handleDayClick(day) {
    setSelectedDate({ day, month: currentMonth, year: currentYear });
    setSelectedTime(null);
    setSlots(getSlotsForDay(day));
  }

  function handleTimeClick(time) {
    setSelectedTime(time);
  }

  function handleMonthChange(direction) {
    let newMonth = currentMonth + direction;
    let newYear = currentYear;
    if (newMonth < 0) {
      newMonth = 11;
      newYear -= 1;
    } else if (newMonth > 11) {
      newMonth = 0;
      newYear += 1;
    }
    setCurrentMonth(newMonth);
    setCurrentYear(newYear);
  }

  const dateObject = new Date(selectedDate.year, selectedDate.month, selectedDate.day);
  const dateText = `${DAYS_OF_WEEK[dateObject.getDay()]}, ${selectedDate.day} ${MONTHS_GENITIVE[selectedDate.month]} ${selectedDate.year}`;

  function handleNext() {
    if (!selectedTime) {
      window.alert("Пожалуйста, выберите время");
      return;
    }
    const rawBooking = localStorage.getItem("elair-booking");
    let booking = {};
    if (rawBooking) {
      try {
        booking = JSON.parse(rawBooking);
      } catch {
        booking = {};
      }
    }
    booking.date = selectedDate;
    booking.time = selectedTime;
    localStorage.setItem("elair-booking", JSON.stringify(booking));
    window.alert("Дата и время сохранены");
  }

  return (
    <div className="booking-page">
      <Header />
      <main className="booking-layout">
        <div className="booking-header-row">
          <div className="booking-title-with-back">
            <button className="booking-back-button" type="button" onClick={() => window.history.back()}>←</button>
            <span className="booking-page-title">Выбор даты и времени</span>
          </div>
          <StepIndicator />
        </div>

        <div className="panels">
          <Calendar
            currentMonth={currentMonth}
            currentYear={currentYear}
            today={today}
            selectedDate={selectedDate}
            onDayClick={handleDayClick}
            onMonthChange={handleMonthChange}
          />
          <TimeSlots slots={slots} selectedTime={selectedTime} onTimeClick={handleTimeClick} />
        </div>

        <BottomBar dateText={dateText} selectedTime={selectedTime} onNext={handleNext} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
