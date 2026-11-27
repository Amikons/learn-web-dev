// LUMI BEAUTY — интерактивный календарь записи
// Автор проекта: Артём Игнашев

const MONTHS_NOMINATIVE = [
  'январь', 'февраль', 'март', 'апрель', 'май', 'июнь',
  'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'
];

const MONTHS_GENITIVE = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
];

const DAYS_OF_WEEK = [
  'Воскресенье', 'Понедельник', 'Вторник', 'Среда',
  'Четверг', 'Пятница', 'Суббота'
];

// Демонстрационные свободные интервалы. Часть времени занята.
const SLOT_DATA = {
  default: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
            '12:00', '12:30', '13:00', '14:00', '14:30', '15:00',
            '15:30', '16:00', '16:30', '17:00', '17:30', '18:00'],
  weekend: ['10:00', '10:30', '11:00', '12:00', '12:30', '13:30',
            '14:00', '15:00', '16:00', '16:30'],
  few: ['11:00', '13:00', '15:30', '17:00']
};
const BUSY_SLOTS = ['09:30', '11:30', '14:30', '16:00'];

const today = new Date();
today.setHours(0, 0, 0, 0);

const state = {
  currentMonth: today.getMonth(),
  currentYear: today.getFullYear(),
  selectedDay: today.getDate(),
  selectedTime: null,
  slots: []
};

const calendarGrid = document.querySelector('#calendar-grid');
const monthTitle = document.querySelector('#month-title');
const slotsDate = document.querySelector('#slots-date');
const timeSlots = document.querySelector('#time-slots');
const summaryDate = document.querySelector('#summary-date');
const continueButton = document.querySelector('#continue-button');
const prevMonthButton = document.querySelector('#prev-month');
const nextMonthButton = document.querySelector('#next-month');

// Возвращает календарь в виде массива недель (понедельник — первый день).
function buildCalendarGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const mondayOffset = (firstDay.getDay() + 6) % 7;
  const cells = [];

  for (let i = 0; i < mondayOffset; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);

  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }
  return weeks;
}

function compareDates(date1, date2) {
  const first = new Date(date1.getFullYear(), date1.getMonth(), date1.getDate()).getTime();
  const second = new Date(date2.getFullYear(), date2.getMonth(), date2.getDate()).getTime();
  return first - second;
}

function isDateSelectable(day, month, year, currentDate = today) {
  return compareDates(new Date(year, month, day), currentDate) >= 0;
}

function getDateSlots(day, month, year) {
  const date = new Date(year, month, day);
  const weekday = date.getDay();
  if (weekday === 0 || weekday === 6) return SLOT_DATA.weekend;
  if (day % 4 === 0) return SLOT_DATA.few;
  return SLOT_DATA.default;
}

function formatSelectedDate() {
  if (!state.selectedDay) return 'Выберите дату и время';
  const date = new Date(state.currentYear, state.currentMonth, state.selectedDay);
  const weekday = DAYS_OF_WEEK[date.getDay()];
  return `${weekday}, ${state.selectedDay} ${MONTHS_GENITIVE[state.currentMonth]} ${state.currentYear}` +
    (state.selectedTime ? ` • ${state.selectedTime}` : ' • выберите время');
}

function renderCalendar() {
  monthTitle.textContent = `${MONTHS_NOMINATIVE[state.currentMonth]} ${state.currentYear}`;
  const weeks = buildCalendarGrid(state.currentYear, state.currentMonth);

  calendarGrid.innerHTML = weeks.map(week => week.map(day => {
    if (day === null) return '<span class="calendar-empty"></span>';

    const selectable = isDateSelectable(day, state.currentMonth, state.currentYear);
    const isSelected = day === state.selectedDay;
    const isToday = compareDates(new Date(state.currentYear, state.currentMonth, day), today) === 0;
    const classes = [
      'calendar-day',
      selectable ? '' : 'is-past',
      isSelected ? 'is-selected' : '',
      isToday ? 'is-today' : '',
      selectable ? 'has-slots' : ''
    ].filter(Boolean).join(' ');

    return `<button type="button" class="${classes}" data-day="${day}"
      ${selectable ? '' : 'disabled'}
      aria-pressed="${isSelected}" aria-label="${day} ${MONTHS_GENITIVE[state.currentMonth]}">${day}</button>`;
  }).join('')).join('');

  calendarGrid.querySelectorAll('.calendar-day:not(:disabled)').forEach(button => {
    button.addEventListener('click', () => onDayClick(Number(button.dataset.day)));
  });

  // Стрелка назад недоступна, если предыдущий месяц целиком в прошлом.
  const firstOfCurrentMonth = new Date(state.currentYear, state.currentMonth, 1);
  const previousMonthLastDay = new Date(state.currentYear, state.currentMonth, 0);
  prevMonthButton.disabled = compareDates(previousMonthLastDay, today) < 0;
  prevMonthButton.style.opacity = prevMonthButton.disabled ? '0.35' : '1';
  prevMonthButton.style.cursor = prevMonthButton.disabled ? 'not-allowed' : 'pointer';
}

function renderTimeSlots() {
  if (!state.selectedDay) {
    slotsDate.textContent = 'Выберите день';
    timeSlots.innerHTML = '<p class="empty-slots">Сначала выберите дату в календаре.</p>';
    return;
  }

  slotsDate.textContent = `${state.selectedDay} ${MONTHS_GENITIVE[state.currentMonth]}`;
  state.slots = getDateSlots(state.selectedDay, state.currentMonth, state.currentYear);

  const selectedDate = new Date(state.currentYear, state.currentMonth, state.selectedDay);
  const isToday = compareDates(selectedDate, today) === 0;
  const currentMinutes = today.getHours() * 60 + today.getMinutes();

  const availableSlots = state.slots.filter(time => {
    if (!isToday) return true;
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes > currentMinutes;
  });

  if (availableSlots.length === 0) {
    timeSlots.innerHTML = '<p class="empty-slots">На этот день свободного времени больше нет. Выберите другую дату.</p>';
    return;
  }

  timeSlots.innerHTML = availableSlots.map(time => {
    const isBusy = BUSY_SLOTS.includes(time);
    const isSelected = state.selectedTime === time;
    return `<button type="button" class="time-slot ${isSelected ? 'is-selected' : ''}"
      data-time="${time}" ${isBusy ? 'disabled aria-label="' + time + ', занято"' : ''}
      aria-pressed="${isSelected}">${time}${isBusy ? ' · занято' : ''}</button>`;
  }).join('');

  timeSlots.querySelectorAll('.time-slot:not(:disabled)').forEach(button => {
    button.addEventListener('click', () => onTimeSlotClick(button.dataset.time));
  });
}

function updateBottomBar() {
  summaryDate.textContent = formatSelectedDate();
  continueButton.disabled = !state.selectedDay || !state.selectedTime;
}

function onDayClick(day) {
  if (!isDateSelectable(day, state.currentMonth, state.currentYear)) return;
  state.selectedDay = day;
  state.selectedTime = null;
  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
}

function onTimeSlotClick(time) {
  state.selectedTime = time;
  renderTimeSlots();
  updateBottomBar();
}

function changeMonth(offset) {
  const next = new Date(state.currentYear, state.currentMonth + offset, 1);
  const lastDayOfNextMonth = new Date(next.getFullYear(), next.getMonth() + 1, 0);
  if (offset < 0 && compareDates(lastDayOfNextMonth, today) < 0) return;

  state.currentMonth = next.getMonth();
  state.currentYear = next.getFullYear();

  const monthStart = new Date(state.currentYear, state.currentMonth, 1);
  const monthEnd = new Date(state.currentYear, state.currentMonth + 1, 0);
  if (compareDates(monthEnd, today) < 0) {
    state.selectedDay = null;
  } else if (compareDates(monthStart, today) < 0) {
    state.selectedDay = today.getDate();
  } else {
    state.selectedDay = 1;
  }
  state.selectedTime = null;
  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
}

function setupMonthNavigation() {
  prevMonthButton.addEventListener('click', () => changeMonth(-1));
  nextMonthButton.addEventListener('click', () => changeMonth(1));
}

function setupContinueButton() {
  continueButton.addEventListener('click', () => {
    if (!state.selectedDay || !state.selectedTime) return;
    alert(`Вы выбрали: ${formatSelectedDate()}`);
  });
}

function init() {
  // При первом открытии сразу показываем сегодняшний день и его время.
  setupMonthNavigation();
  setupContinueButton();
  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
}

document.addEventListener('DOMContentLoaded', init);
