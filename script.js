// ==================== LOCALSTORAGE AUTHENTICATION ====================

// Initialize demo users in localStorage
function initializeDemoUsers() {
  if (!localStorage.getItem('users')) {
    const demoUsers = [
      {
        id: 1,
        email: 'homeowner@demo.com',
        password: 'homeowner123',
        role: 'Homeowner',
        name: 'John Homeowner'
      },
      {
        id: 2,
        email: 'technician@demo.com',
        password: 'technician123',
        role: 'Technician',
        name: 'Sarah Technician'
      },
      {
        id: 3,
        email: 'admin@demo.com',
        password: 'admin123',
        role: 'Admin',
        name: 'Admin User'
      }
    ];
    localStorage.setItem('users', JSON.stringify(demoUsers));
  }
}

// Login functionality with localStorage validation
function login() {
  const email = document.getElementById('email')?.value || document.querySelector('input[type="email"]')?.value;
  const password = document.getElementById('password')?.value || document.querySelector('input[type="password"]')?.value;
  const role = document.getElementById('role')?.value || document.querySelector('select')?.value;

  // Validation
  if (!email || !password || !role || role === "" || role === "Select Role" || role === "👤 Select Your Role") {
    showNotification("Please fill in all fields", "error");
    return;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showNotification("Please enter a valid email address", "error");
    return;
  }

  // Get users from localStorage
  const users = JSON.parse(localStorage.getItem('users') || '[]');

  // Clean role value
  const cleanRole = role.replace(/^[^\s]+\s/, ''); // Remove emoji prefix

  // Find matching user
  const user = users.find(u =>
    u.email === email &&
    u.password === password &&
    u.role === cleanRole
  );

  if (!user) {
    showNotification("Invalid credentials or role mismatch", "error");
    return;
  }

  // Show loading
  showNotification("Logging in...", "info");

  // Store session
  localStorage.setItem('currentUser', JSON.stringify(user));
  localStorage.setItem('isLoggedIn', 'true');

  // Navigate based on role
  setTimeout(() => {
    showNotification(`Welcome, ${user.name}!`, "success");

    setTimeout(() => {
      if (user.role === "Homeowner") {
        window.location.href = "dashboard.html";
      }
      else if (user.role === "Technician") {
        window.location.href = "technician.html";
      }
      else if (user.role === "Admin") {
        window.location.href = "admin.html";
      }
    }, 500);
  }, 800);
}

// Logout functionality
function logout() {
  localStorage.removeItem('currentUser');
  localStorage.removeItem('isLoggedIn');
  showNotification("Logged out successfully", "success");
  setTimeout(() => {
    window.location.href = "index.html";
  }, 1000);
}

// Check if user is logged in
function checkAuth() {
  const isLoggedIn = localStorage.getItem('isLoggedIn');
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

  // If on login page and already logged in, redirect to dashboard
  if (window.location.pathname.includes('index.html') && isLoggedIn) {
    if (currentUser) {
      if (currentUser.role === 'Homeowner') {
        window.location.href = 'dashboard.html';
      } else if (currentUser.role === 'Technician') {
        window.location.href = 'technician.html';
      } else if (currentUser.role === 'Admin') {
        window.location.href = 'admin.html';
      }
    }
  }

  // If on protected page and not logged in, redirect to login
  const protectedPages = ['dashboard.html', 'technician.html', 'admin.html', 'scheduler.html', 'appliances.html'];
  const currentPage = window.location.pathname.split('/').pop();

  if (protectedPages.includes(currentPage) && !isLoggedIn) {
    showNotification("Please log in to access this page", "warning");
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1500);
  }

  return currentUser;
}

// Get current user info
function getCurrentUser() {
  return JSON.parse(localStorage.getItem('currentUser') || 'null');
}

// ==================== NOTIFICATION SYSTEM ====================
function showNotification(message, type = "info") {
  // Remove existing notifications
  const existingNotif = document.querySelector('.notification-toast');
  if (existingNotif) {
    existingNotif.remove();
  }

  // Create notification element
  const notification = document.createElement('div');
  notification.className = 'notification-toast';

  // Set color based on type
  let bgColor = 'linear-gradient(135deg, #3b82f6, #2563eb)'; // info - blue
  let icon = '💡';

  if (type === 'success') {
    bgColor = 'linear-gradient(135deg, #10b981, #059669)'; // green
    icon = '✅';
  } else if (type === 'error') {
    bgColor = 'linear-gradient(135deg, #ef4444, #dc2626)'; // red
    icon = '❌';
  } else if (type === 'warning') {
    bgColor = 'linear-gradient(135deg, #f59e0b, #d97706)'; // orange
    icon = '⚠️';
  }

  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${bgColor};
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    z-index: 10000;
    font-weight: 600;
    animation: slideInRight 0.3s ease;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    max-width: 400px;
  `;

  notification.innerHTML = `
    <span style="font-size: 1.5rem;">${icon}</span>
    <span>${message}</span>
  `;

  document.body.appendChild(notification);

  // Auto remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

// Add CSS animations for notifications
if (!document.querySelector('#notification-styles')) {
  const style = document.createElement('style');
  style.id = 'notification-styles';
  style.textContent = `
    @keyframes slideInRight {
      from {
        opacity: 0;
        transform: translateX(100px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
    
    @keyframes slideOutRight {
      from {
        opacity: 1;
        transform: translateX(0);
      }
      to {
        opacity: 0;
        transform: translateX(100px);
      }
    }
  `;
  document.head.appendChild(style);
}

// ==================== NOTIFICATIONS PAGE ====================
function showNotifications() {
  showNotification("You have 3 new notifications", "info");
  // In a real app, this would open a notifications panel
}

// ==================== SCHEDULER FUNCTIONALITY ====================
function scheduleMaintenanceTask() {
  const appliance = document.getElementById('appliance')?.value;
  const scheduleDate = document.getElementById('scheduleDate')?.value;
  const scheduleTime = document.getElementById('scheduleTime')?.value;
  const priority = document.getElementById('priority')?.value;
  const notes = document.getElementById('notes')?.value;

  if (!appliance || !scheduleDate || !scheduleTime || !priority) {
    showNotification("Please fill in all required fields", "error");
    return;
  }

  // Show success message
  showNotification("Maintenance scheduled successfully! 🎉", "success");

  // Reset form after short delay
  setTimeout(() => {
    document.getElementById('schedulerForm')?.reset();
  }, 1000);
}

// ==================== APPLIANCE MANAGEMENT ====================
function addNewAppliance() {
  const applianceName = prompt("Enter appliance name:");
  if (applianceName) {
    showNotification(`${applianceName} added successfully!`, "success");
    // In a real app, this would open a modal or form
  }
}

// ==================== TECHNICIAN FUNCTIONS ====================
function acceptJob(jobId) {
  showNotification(`Job accepted! Preparing details...`, "success");
  // In a real app, this would update the job status in the database
}

function updateJobStatus(jobId) {
  const status = prompt("Enter new status (e.g., 'Diagnosing', 'Repairing', 'Testing'):");
  if (status) {
    showNotification(`Job status updated to: ${status}`, "success");
  }
}

function completeJob(jobId) {
  const confirm = window.confirm("Mark this job as completed?");
  if (confirm) {
    showNotification("Job marked as completed! 🎉", "success");
    // In a real app, this would update the database and trigger payment
  }
}

// ==================== SCROLL ANIMATIONS ====================
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe all boxes
  document.querySelectorAll('.box').forEach(box => {
    box.style.opacity = '0';
    box.style.transform = 'translateY(20px)';
    box.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(box);
  });
}

// ==================== COUNTER ANIMATION ====================
function animateCounter(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16); // 60 FPS
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

// ==================== INITIALIZE ON PAGE LOAD ====================
document.addEventListener('DOMContentLoaded', () => {
  // Initialize demo users in localStorage
  initializeDemoUsers();

  // Check authentication
  const currentUser = checkAuth();

  // Display user info if logged in
  if (currentUser) {
    console.log('Logged in as:', currentUser.name, '(' + currentUser.role + ')');
  }

  // Initialize scroll animations
  initScrollAnimations();

  // Animate counters if they exist
  document.querySelectorAll('.stats-number').forEach(counter => {
    const text = counter.textContent;
    const number = parseInt(text.replace(/[^0-9]/g, ''));
    if (!isNaN(number)) {
      counter.textContent = '0';
      setTimeout(() => {
        animateCounter(counter, number);
      }, 300);
    }
  });

  // Add active class to current page in navbar
  const currentPage = window.location.pathname.split('/').pop();
  document.querySelectorAll('.navbar a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });

  // Set minimum date for scheduler to today
  const dateInput = document.getElementById('scheduleDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  // Add form submit handlers
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      login();
    });
  }

  const schedulerForm = document.getElementById('schedulerForm');
  if (schedulerForm) {
    schedulerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      scheduleMaintenanceTask();
    });
  }

  // Add hover effects to cards
  document.querySelectorAll('.box, .card').forEach(element => {
    element.addEventListener('mouseenter', function () {
      this.style.transform = 'translateY(-10px) scale(1.02)';
    });

    element.addEventListener('mouseleave', function () {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });

  console.log('🚀 AI Predictive Home Maintenance System Initialized');
  console.log('✨ All animations and interactions are ready!');
});

// ==================== UTILITY FUNCTIONS ====================
function formatDate(date) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(date).toLocaleDateString('en-US', options);
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
}

// ==================== API INTEGRATION (PLACEHOLDER) ====================
// These functions would connect to your backend API in production

async function fetchDashboardData() {
  // Placeholder for API call
  // const response = await fetch('/api/dashboard');
  // const data = await response.json();
  // return data;
  console.log('Dashboard data would be fetched from API');
}

async function fetchAppliances() {
  // Placeholder for API call
  console.log('Appliances would be fetched from API');
}

async function createSchedule(scheduleData) {
  // Placeholder for API call
  console.log('Schedule would be created via API:', scheduleData);
}

// ==================== EXPORT FOR TESTING ====================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    login,
    showNotification,
    scheduleMaintenanceTask,
    addNewAppliance,
    acceptJob,
    updateJobStatus,
    completeJob
  };
}
