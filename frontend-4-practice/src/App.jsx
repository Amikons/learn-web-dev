import { useEffect, useRef, useState } from "react";
import Header from "./components/Header";
import StepIndicator from "./components/StepIndicator";
import Calendar from "./components/Calendar";
import TimeSlots from "./components/TimeSlots";
import BottomBar from "./components/BottomBar";
import Footer from "./components/Footer";
import { DAYS_OF_WEEK, MONTHS_GENITIVE } from "./data/date";
import { fetchToday, fetchSlots } from "./api";
import "./styles/booking.css";

function App() {
  const [today, setToday] = useState(null);
  const [loadingToday, setLoadingToday] = useState(true);
  const [errorToday, setErrorToday] = useState("");

  const [currentMonth, setCurrentMonth] = useState(null);
  const [currentYear, setCurrentYear] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const [slots, setSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [errorSlots, setErrorSlots] = useState("");

  // Номер последнего запроса не позволяет старому ответу
  // перезаписать слоты для уже выбранной даты.
  const slotsRequestId = useRef(0);

  useEffect(() => {
    async function loadToday() {
      try {
        setLoadingToday(true);
        setErrorToday("");
        const data = await fetchToday();

        setToday(data);
        setCurrentMonth(data.month);
        setCurrentYear(data.year);
        setSelectedDate({ day: data.day, month: data.month, year: data.year });

        await loadSlots({ day: data.day, month: data.month, year: data.year });
      } catch (error) {
        setErrorToday(error.message || "Не удалось загрузить дату");
      } finally {
        setLoadingToday(false);
      }
    }

    loadToday();
  }, []);

  async function loadSlots(date) {
    const requestId = ++slotsRequestId.current;
    try {
      setLoadingSlots(true);
      setErrorSlots("");
      setSelectedTime(null);

      const data = await fetchSlots(date);

      // Проверяем, что ответ относится к текущему выбранному дню.
      const sameDate =
        data.date.day === date.day &&
        data.date.month === date.month &&
        data.date.year === date.year;

      if (requestId !== slotsRequestId.current || !sameDate) return;

      setSlots(data.slots);
    } catch (error) {
      if (requestId !== slotsRequestId.current) return;
      setErrorSlots(error.message || "Не удалось загрузить слоты");
      setSlots([]);
    } finally {
      if (requestId === slotsRequestId.current) {
        setLoadingSlots(false);
      }
    }
  }

  function handleDayClick(day) {
    const date = { day, month: currentMonth, year: currentYear };
    setSelectedDate(date);
    loadSlots(date);
  }

  function handleTimeClick(time) {
    setSelectedTime(time);
  }

  function handleMonthChange(direction) {
    let month = currentMonth + direction;
    let year = currentYear;

    if (month < 0) {
      month = 11;
      year -= 1;
    } else if (month > 11) {
      month = 0;
      year += 1;
    }

    setCurrentMonth(month);
    setCurrentYear(year);
  }

  if (loadingToday) {
    return <div className="app-message">Загрузка…</div>;
  }

  if (errorToday) {
    return (
      <div className="app-message error-message">
        Ошибка загрузки календаря: {errorToday}
      </div>
    );
  }

  const dateObject = new Date(
    selectedDate.year,
    selectedDate.month,
    selectedDate.day
  );
  const dateText = `${DAYS_OF_WEEK[dateObject.getDay()]}, ${selectedDate.day} ${MONTHS_GENITIVE[selectedDate.month]} ${selectedDate.year}`;

  function handleNext() {
    if (!selectedTime) {
      window.alert("Пожалуйста, выберите время");
      return;
    }
    window.alert(`Выбрано: ${dateText} • ${selectedTime}`);
  }

  return (
    <div className="booking-page">
      <Header />
      <main className="booking-layout">
        <div className="booking-header-row">
          <div className="booking-title-with-back">
            <button
              className="booking-back-button"
              type="button"
              onClick={() => window.history.back()}
            >
              ←
            </button>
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

          {loadingSlots ? (
            <section className="time-box">
              <span className="time-title">Доступное время</span>
              <p className="loading-text">Загрузка слотов…</p>
            </section>
          ) : errorSlots ? (
            <section className="time-box">
              <span className="time-title">Доступное время</span>
              <p className="error-text">Ошибка загрузки слотов: {errorSlots}</p>
            </section>
          ) : (
            <TimeSlots
              slots={slots}
              selectedTime={selectedTime}
              onTimeClick={handleTimeClick}
            />
          )}
        </div>

        <BottomBar
          dateText={dateText}
          selectedTime={selectedTime}
          onNext={handleNext}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
