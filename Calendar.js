document.addEventListener('DOMContentLoaded', () => {
    // 1. EVENT ARRAY (MUST CHANGE INTO JSON FILE FOR SIMPLICITY)
    const SAMPLE_EVENTS = [
    { 
        title: 'Final Day of School', 
        date: '2026-12-18', 
        color: 'purple', 
        desc: 'This has been a great year! Have fun in the english room to watch Project Hail Mary!' 
    },
    { 
        title: '3D Print Pick-Up', 
        date: '2026-12-15', 
        color: 'blue', 
        desc: 'If you attended the Coding and Robotics club 3D modeling and printing meeting, please come to room 311 to pick up your prints! If you have any more models to print, or if you did not attend the meeting, submit a model through the Google Classroom and pick it up after the break!' 
    },
    { 
        title: 'First Day of Break!', 
        date: '2026-12-21', 
        color: 'purple', 
        desc: 'It is finally the break for the holidays! Enjoy your time off!' 
    }
];

    let currentMonthTracker = moment().date(1); 
    let selectedDateTracker = null;

    // DOM ELEMENTS
    const monthYearDisplay = document.getElementById('month-year-display');
    const daysGrid = document.getElementById('days-grid');
    const prevBtn = document.getElementById('prev-month-btn');
    const nextBtn = document.getElementById('next-month-btn');
    const sidebarTitle = document.getElementById('active-date-title');
    const sidebarBody = document.getElementById('sidebar-events-list');

    // RENDER FUNCTION 
    function renderCalendar() {
        daysGrid.innerHTML = ''; // Clear prior grid layout
        monthYearDisplay.textContent = currentMonthTracker.format('MMMM YYYY');

        const firstDayIndex = currentMonthTracker.day();
        const dayOffset = firstDayIndex === 0 ? 6 : firstDayIndex - 1;
        const calendarIterator = currentMonthTracker.clone().subtract(dayOffset, 'days');

        // GRID MAPPING 
        for (let i = 0; i < 42; i++) {
            const dayCell = document.createElement('div');
            dayCell.className = 'day-cell';
            
            // HTML MARKUP FOR DAY NUMBERS
            dayCell.innerHTML = `<span class="day-number">${calendarIterator.format('DD')}</span><div class="dots-container"></div>`;

            const currentIterationString = calendarIterator.format('YYYY-MM-DD');
            dayCell.dataset.date = currentIterationString;

            // STYLE STATES
            if (calendarIterator.month() !== currentMonthTracker.month()) {
                dayCell.classList.add('other-month');
            }
            if (calendarIterator.isSame(moment(), 'day')) {
                dayCell.classList.add('is-today');
            }
            if (selectedDateTracker === currentIterationString) {
                dayCell.classList.add('is-selected');
            }

            const matchingEvents = SAMPLE_EVENTS.filter(ev => ev.date === currentIterationString);
            const dotsWrapper = dayCell.querySelector('.dots-container');
            
            matchingEvents.forEach(ev => {
                const dot = document.createElement('span');
                dot.className = `event-dot dot-${ev.color}`;
                dotsWrapper.appendChild(dot);
            });

            // CLICK LOGIC FOR CELLS
            dayCell.addEventListener('click', () => {
                document.querySelectorAll('.day-cell').forEach(c => c.classList.remove('is-selected'));
                dayCell.classList.add('is-selected');
                selectedDateTracker = currentIterationString;
                updateSidebar(currentIterationString, matchingEvents);
            });

            daysGrid.appendChild(dayCell);
            calendarIterator.add(1, 'days'); // ITERATOR ADVANCE FORWARD
        }
    }

    // SIDEBAR INTERFERANCE MAPPING
    function updateSidebar(dateString, events) {
        const formattedDate = moment(dateString).format('dddd, MMMM Do YYYY');
        sidebarTitle.innerHTML = `<h2>${formattedDate}</h2>`;

        if (events.length === 0) {
            sidebarBody.innerHTML = `<p class="no-events">No events scheduled for this day.</p>`;
            return;
        }

        sidebarBody.innerHTML = events.map(ev => `
            <div class="sidebar-event-card border-${ev.color}">
                <h3>${ev.title}</h3>
                <p>${ev.desc || 'No description provided.'}</p>
            </div>
        `).join('');
    }

    // NAV
    prevBtn.addEventListener('click', () => { currentMonthTracker.subtract(1, 'months'); renderCalendar(); });
    nextBtn.addEventListener('click', () => { currentMonthTracker.add(1, 'months'); renderCalendar(); });

    // INIT CALL
    renderCalendar();
});