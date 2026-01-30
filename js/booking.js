// ========================================
// BOOKING PAGE FUNCTIONALITY
// ========================================

// Booking State
let bookingState = {
    sport: null,
    sportName: null,
    price: 0,
    court: null,
    date: null,
    dateFormatted: null,
    time: null,
    duration: 1
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', function () {
    initDatePicker();
    initSportSelection();
    initCourtSelection();
    initTimeSelection();
    initDurationSelection();
    checkUrlParams();
});

// ========================================
// DATE PICKER
// ========================================
function initDatePicker() {
    const datePicker = document.getElementById('datePicker');
    if (!datePicker) return;

    const today = new Date();
    datePicker.innerHTML = '';

    for (let i = 0; i < 14; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);

        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

        const dateOption = document.createElement('div');
        dateOption.className = 'date-option';
        dateOption.dataset.date = date.toISOString().split('T')[0];
        dateOption.innerHTML = `
      <div class="date-day">${dayNames[date.getDay()]}</div>
      <div class="date-num">${date.getDate()}</div>
      <div class="date-month">${monthNames[date.getMonth()]}</div>
    `;

        dateOption.addEventListener('click', function () {
            document.querySelectorAll('.date-option').forEach(el => el.classList.remove('selected'));
            this.classList.add('selected');
            bookingState.date = this.dataset.date;
            bookingState.dateFormatted = `${dayNames[date.getDay()]}, ${monthNames[date.getMonth()]} ${date.getDate()}`;
            updateSummary();
            randomizeTimeSlots();
        });

        datePicker.appendChild(dateOption);
    }
}

// ========================================
// SPORT SELECTION
// ========================================
function initSportSelection() {
    const sportOptions = document.querySelectorAll('#sportOptions .sport-option');

    sportOptions.forEach(option => {
        option.addEventListener('click', function () {
            sportOptions.forEach(el => el.classList.remove('selected'));
            this.classList.add('selected');

            bookingState.sport = this.dataset.sport;
            bookingState.sportName = this.querySelector('div').textContent;
            bookingState.price = parseInt(this.dataset.price);

            updateSummary();
            updateCourts();
        });
    });
}

// ========================================
// COURT SELECTION
// ========================================
function initCourtSelection() {
    const courtOptions = document.querySelectorAll('#courtOptions .court-option');

    courtOptions.forEach(option => {
        option.addEventListener('click', function () {
            courtOptions.forEach(el => el.classList.remove('selected'));
            this.classList.add('selected');

            bookingState.court = this.dataset.court;
            updateSummary();
        });
    });
}

function updateCourts() {
    const courtOptionsContainer = document.getElementById('courtOptions');
    if (!courtOptionsContainer) return;

    const courtData = {
        badminton: [
            { name: 'Badminton Court 1', info: 'Standard Court • Indoor' },
            { name: 'Badminton Court 2', info: 'Standard Court • Indoor' },
            { name: 'Badminton Court 3', info: 'Premium Court • Indoor' },
            { name: 'Badminton Court 4', info: 'Premium Court • Indoor' }
        ],
        basketball: [
            { name: 'Basketball Court A', info: 'Full Size • Indoor' },
            { name: 'Basketball Court B', info: 'Full Size • Indoor' },
            { name: 'Half Court 1', info: 'Half Size • Indoor' }
        ],
        football: [
            { name: 'Futsal Pitch 1', info: '5-a-side • Indoor' },
            { name: 'Futsal Pitch 2', info: '5-a-side • Indoor' },
            { name: 'Futsal Pitch 3', info: '7-a-side • Indoor' }
        ],
        tennis: [
            { name: 'Tennis Court 1', info: 'Hard Court • Indoor' },
            { name: 'Tennis Court 2', info: 'Hard Court • Indoor' }
        ],
        volleyball: [
            { name: 'Volleyball Court 1', info: 'Standard • Indoor' },
            { name: 'Volleyball Court 2', info: 'Standard • Indoor' }
        ],
        squash: [
            { name: 'Squash Court 1', info: 'Singles • Indoor' },
            { name: 'Squash Court 2', info: 'Singles • Indoor' },
            { name: 'Squash Court 3', info: 'Doubles • Indoor' }
        ],
        tabletennis: [
            { name: 'Table 1', info: 'Competition Table' },
            { name: 'Table 2', info: 'Competition Table' },
            { name: 'Table 3', info: 'Practice Table' },
            { name: 'Table 4', info: 'Practice Table' }
        ],
        cricket: [
            { name: 'Net 1', info: 'Bowling Machine' },
            { name: 'Net 2', info: 'Standard' },
            { name: 'Net 3', info: 'Standard' }
        ]
    };

    const courts = courtData[bookingState.sport] || courtData.badminton;

    courtOptionsContainer.innerHTML = courts.map(court => `
    <div class="court-option" data-court="${court.name}">
      <div class="court-name">${court.name}</div>
      <div class="court-info">${court.info}</div>
    </div>
  `).join('');

    // Re-initialize court selection
    initCourtSelection();
}

// ========================================
// TIME SELECTION
// ========================================
function initTimeSelection() {
    const timeSlots = document.querySelectorAll('#timeSlots .time-slot');

    timeSlots.forEach(slot => {
        slot.addEventListener('click', function () {
            if (this.classList.contains('unavailable')) return;

            timeSlots.forEach(el => el.classList.remove('selected'));
            this.classList.add('selected');

            bookingState.time = this.textContent;
            updateSummary();
        });
    });
}

function randomizeTimeSlots() {
    const timeSlots = document.querySelectorAll('#timeSlots .time-slot');

    timeSlots.forEach(slot => {
        slot.classList.remove('unavailable', 'selected');
        // Randomly make some slots unavailable
        if (Math.random() < 0.2) {
            slot.classList.add('unavailable');
        }
    });

    // Re-initialize time selection
    initTimeSelection();

    // Reset selected time
    bookingState.time = null;
    updateSummary();
}

// ========================================
// DURATION SELECTION
// ========================================
function initDurationSelection() {
    const durationOptions = document.querySelectorAll('#durationOptions .sport-option');

    durationOptions.forEach(option => {
        option.addEventListener('click', function () {
            durationOptions.forEach(el => el.classList.remove('selected'));
            this.classList.add('selected');

            bookingState.duration = parseFloat(this.dataset.duration);
            updateSummary();
        });
    });
}

// ========================================
// UPDATE SUMMARY
// ========================================
function updateSummary() {
    document.getElementById('summarySport').textContent = bookingState.sportName || 'Not selected';
    document.getElementById('summaryCourt').textContent = bookingState.court || 'Not selected';
    document.getElementById('summaryDate').textContent = bookingState.dateFormatted || 'Not selected';
    document.getElementById('summaryTime').textContent = bookingState.time || 'Not selected';
    document.getElementById('summaryDuration').textContent = `${bookingState.duration} Hour${bookingState.duration > 1 ? 's' : ''}`;
    document.getElementById('summaryRate').textContent = `$${bookingState.price}/hr`;

    const total = bookingState.price * bookingState.duration;
    document.getElementById('summaryTotal').textContent = `$${total.toFixed(2)}`;
}

// ========================================
// CONFIRM BOOKING
// ========================================
function confirmBooking() {
    // Validate required fields
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();

    // Clear previous errors
    document.querySelectorAll('.form-control').forEach(el => el.classList.remove('error'));

    let hasError = false;

    if (!bookingState.sport) {
        showToast('Please select a sport', 'error');
        hasError = true;
    }

    if (!bookingState.court) {
        showToast('Please select a court', 'error');
        hasError = true;
    }

    if (!bookingState.date) {
        showToast('Please select a date', 'error');
        hasError = true;
    }

    if (!bookingState.time) {
        showToast('Please select a time slot', 'error');
        hasError = true;
    }

    if (!fullName) {
        document.getElementById('fullName').classList.add('error');
        hasError = true;
    }

    if (!email || !validateEmail(email)) {
        document.getElementById('email').classList.add('error');
        hasError = true;
    }

    if (!phone) {
        document.getElementById('phone').classList.add('error');
        hasError = true;
    }

    if (hasError) {
        if (!fullName || !email || !phone) {
            showToast('Please fill in all required fields', 'error');
        }
        return;
    }

    // Generate booking reference
    const bookingRef = 'SPZ-' + Math.random().toString(36).substr(2, 6).toUpperCase();

    // Create booking object
    const booking = {
        ref: bookingRef,
        sport: bookingState.sportName,
        court: bookingState.court,
        date: bookingState.date,
        dateFormatted: bookingState.dateFormatted,
        time: bookingState.time,
        duration: bookingState.duration,
        total: bookingState.price * bookingState.duration,
        customer: {
            name: fullName,
            email: email,
            phone: phone,
            players: document.getElementById('players').value,
            notes: document.getElementById('notes').value
        },
        status: 'confirmed',
        createdAt: new Date().toISOString()
    };

    // Save to localStorage
    let bookings = JSON.parse(localStorage.getItem('sportzone_bookings') || '[]');
    bookings.push(booking);
    localStorage.setItem('sportzone_bookings', JSON.stringify(bookings));

    // Update modal
    document.getElementById('bookingRef').textContent = bookingRef;
    document.getElementById('bookingDateTime').textContent = `${bookingState.dateFormatted} at ${bookingState.time}`;

    // Show confirmation modal
    openModal('confirmationModal');
}

// ========================================
// URL PARAMS
// ========================================
function checkUrlParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const sport = urlParams.get('sport');

    if (sport) {
        const sportOption = document.querySelector(`#sportOptions .sport-option[data-sport="${sport}"]`);
        if (sportOption) {
            sportOption.click();
        }
    }
}

// Email validation helper
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}
