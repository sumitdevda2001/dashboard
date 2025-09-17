document.addEventListener("DOMContentLoaded", () => {
  // hidden menu navbar
  const sidebar = document.getElementById("sidebar");
  const menuBtn = document.getElementById("menu-btn");
  const closeSidebar = document.getElementById("close-sidebar");

  // Open sidebar
  menuBtn.addEventListener("click", () => {
    sidebar.classList.add("show");
  });

  // Close sidebar
  closeSidebar.addEventListener("click", () => {
    sidebar.classList.remove("show");
  });



  // Refresh button → reload page
  document.getElementById("refresh-btn").addEventListener("click", () => {
    location.reload();
  });

  // Email button → show popup
  document.getElementById("email-btn").addEventListener("click", () => {
    alert("Open Email Popup (to be implemented)");
  });

  // Menu switching
  document.querySelectorAll(".menu-item").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelector(".menu-item.active")?.classList.remove("active");
      btn.classList.add("active");
      document.querySelector(".breadcrumb").innerHTML = 
        `<span>${btn.textContent}</span> > Path 2 > Path 3`;
    });
  });

  // Tabs switching
  document.querySelectorAll(".tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelector(".tab.active")?.classList.remove("active");
      tab.classList.add("active");
      document.querySelector(".tab-content h3").textContent = tab.textContent + " Content";
    });
  });

  // Tab switching logic
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    // switch active tab
    document.querySelector(".tab.active")?.classList.remove("active");
    tab.classList.add("active");

    // switch tab content
    document.querySelector(".tab-content.active")?.classList.remove("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});



  // Toggle sidebar
document.getElementById("menu-btn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("sidebar-hidden");
});

// Toggle notifications
document.getElementById("notification").addEventListener("click", () => {
  document.getElementById("notification-dropdown").classList.toggle("notification-hidden");
});

// Toggle profile
document.getElementById("profile-btn").addEventListener("click", () => {
  document.getElementById("profile-dropdown").classList.toggle("profile-hidden");
});


// time-tracker
let timerInterval;
let elapsedSeconds = 0;

const timerModal = document.getElementById("timer-modal");
const timerBtn = document.getElementById("timer-btn");
const resetBtn = document.getElementById("reset-btn");
const closeTimer = document.getElementById("close-timer");
const timerDisplay = document.getElementById("timer-display");
const openTimerBtn = document.querySelector(".btn.btn-primary"); // Start Timer in profile card

// Format time as HH:MM:SS
function formatTime(seconds) {
  const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  return `${hrs}:${mins}:${secs}`;
}

// Open modal
openTimerBtn.addEventListener("click", () => {
  timerModal.classList.remove("modal-hidden");
});

// Close modal
closeTimer.addEventListener("click", () => {
  timerModal.classList.add("modal-hidden");
  clearInterval(timerInterval);
  timerInterval = null;
  timerBtn.textContent = "Start Timer";
});

// Start/Stop Timer
timerBtn.addEventListener("click", () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    timerBtn.textContent = "Start Timer";
  } else {
    timerInterval = setInterval(() => {
      elapsedSeconds++;
      timerDisplay.textContent = formatTime(elapsedSeconds);
    }, 1000);
    timerBtn.textContent = "Stop Timer";
  }
});

// Reset Timer
resetBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  elapsedSeconds = 0;
  timerDisplay.textContent = "00:00:00";
  timerBtn.textContent = "Start Timer";
});

// dropdown
const dropdownToggle = document.getElementById("dropdown-toggle");
const dropdownMenu = document.getElementById("dropdown-menu");

// Toggle dropdown
dropdownToggle.addEventListener("click", () => {
  dropdownMenu.classList.toggle("dropdown-hidden");
});

// Close dropdown when clicking outside
document.addEventListener("click", (e) => {
  if (!dropdownToggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
    dropdownMenu.classList.add("dropdown-hidden");
  }
});

// process dropdown
document.querySelectorAll(".process-dropdown").forEach(dropdown => {
  const step = dropdown.querySelector(".step");
  const options = dropdown.querySelector(".dropdown-options");

  // Toggle dropdown
  step.addEventListener("click", () => {
    options.classList.toggle("hidden");
  });

  // Handle option selection
  options.querySelectorAll(".option").forEach(option => {
    option.addEventListener("click", () => {
      step.innerHTML = option.textContent + ' <span class="arrow">▼</span>';
      options.classList.add("hidden");
    });
  });
});

// Optional: close if clicked outside
document.addEventListener("click", (e) => {
  document.querySelectorAll(".process-dropdown .dropdown-options").forEach(opt => {
    if (!opt.parentElement.contains(e.target)) {
      opt.classList.add("hidden");
    }
  });
});

});


