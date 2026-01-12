// All functionality in ONE file - SIMPLE & POWERFUL
class MediCareGrand {
    constructor() {
        this.init();
    }

    init() {
        this.bindEvents();
        this.animateStats();
        this.checkTheme();
    }

    bindEvents() {
        // Tab switching
        document.querySelectorAll('.tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const target = e.target.dataset.tab;
                this.switchTab(target);
            });
        });

        // Form submissions
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        document.getElementById('registerForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });

        // Theme toggle
        document.getElementById('themeBtn').addEventListener('click', () => {
            this.toggleTheme();
        });
    }

    switchTab(target) {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
        
        document.querySelector(`[data-tab="${target}"]`).classList.add('active');
        document.getElementById(target === 'login' ? 'loginForm' : 'registerForm').classList.add('active');
    }

    async handleRegister() {
        const formData = {
            name: document.querySelector('#registerForm input[type="text"]').value,
            email: document.querySelector('#registerForm input[type="email"]').value,
            phone: document.querySelector('#registerForm input[type="tel"]').value,
            password: btoa(document.querySelector('#registerForm input[type="password"]').value + 'salt')
        };

        localStorage.setItem('currentUser', JSON.stringify(formData));
        this.showDashboard();
    }

    async handleLogin() {
        // Simple demo login
        localStorage.setItem('currentUser', JSON.stringify({email: 'demo@medicare.com'}));
        this.showDashboard();
    }

    showDashboard() {
        document.querySelector('.hero').style.display = 'none';
        document.getElementById('dashboardPreview').style.display = 'flex';
    }

    animateStats() {
        const stats = document.querySelectorAll('.stat-num');
        stats.forEach(stat => {
            const target = parseInt(stat.dataset.target);
            let current = 0;
            const increment = target / 100;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target.toLocaleString();
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current).toLocaleString();
                }
            }, 20);
        });
    }

    toggleTheme() {
        document.body.classList.toggle('light-theme');
        localStorage.setItem('theme', document.body.classList.contains('light-theme') ? 'light' : 'dark');
    }

    checkTheme() {
        if (localStorage.getItem('theme') === 'light') {
            document.body.classList.add('light-theme');
        }
    }
}

// Start the GRAND experience
document.addEventListener('DOMContentLoaded', () => {
    new MediCareGrand();
});
// Add to your frontend script.js
class ApiClient {
    constructor() {
        this.baseURL = 'http://localhost:5000/api';
    }

    async request(endpoint, options = {}) {
        const token = localStorage.getItem('token');
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...(token && { Authorization: `Bearer ${token}` })
            },
            ...options
        };

        const response = await fetch(`${this.baseURL}${endpoint}`, config);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'Something went wrong');
        }
        
        return data;
    }

    async login(email, password) {
        return this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });
    }

    async register(userData) {
        return this.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify(userData)
        });
    }

    async getAppointments() {
        return this.request('/appointments');
    }

    async bookAppointment(appointmentData) {
        return this.request('/appointments', {
            method: 'POST',
            body: JSON.stringify(appointmentData)
        });
    }
}

const api = new ApiClient();
