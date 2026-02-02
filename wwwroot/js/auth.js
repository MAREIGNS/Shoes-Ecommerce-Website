// Authentication Logic for PolyVerse

const AUTH_KEY = 'polyverse_auth_user';
const USERS_KEY = 'polyverse_users';

class Auth {
    static register(name, email, password) {
        const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');

        if (users.find(u => u.email === email)) {
            return { success: false, message: 'Email already registered' };
        }

        const newUser = {
            id: Date.now().toString(),
            name,
            email,
            password, // In a real app, this should be hashed!
            joinedDate: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem(USERS_KEY, JSON.stringify(users));

        this.login(email, password);
        return { success: true };
    }

    static login(email, password) {
        const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            // Don't store password in session
            const { password, ...userWithoutPassword } = user;
            localStorage.setItem(AUTH_KEY, JSON.stringify(userWithoutPassword));
            return { success: true };
        }

        return { success: false, message: 'Invalid email or password' };
    }

    static logout() {
        localStorage.removeItem(AUTH_KEY);
        window.location.href = 'index.html';
    }

    static getCurrentUser() {
        return JSON.parse(localStorage.getItem(AUTH_KEY));
    }

    static requireAuth() {
        if (!this.getCurrentUser()) {
            window.location.href = 'login.html';
        }
    }

    static checkAuth() {
        const user = this.getCurrentUser();
        if (user) {
            // Update UI for logged in user
            this.updateNavigation(user);
        }
    }

    static updateNavigation(user) {
        // Find the navbar container
        const navbarNav = document.querySelector('.navbar-nav');
        if (!navbarNav) return;

        // Remove "Get Started" button
        const getStartedBtn = navbarNav.querySelector('.btn-primary');
        if (getStartedBtn && getStartedBtn.textContent.includes('Get Started')) {
            getStartedBtn.parentElement.remove();
        }

        // Check if user dropdown already exists
        if (document.getElementById('user-dropdown')) return;

        // Add User Dropdown
        const userLi = document.createElement('li');
        userLi.className = 'nav-item dropdown ms-lg-3';
        userLi.id = 'user-dropdown';
        userLi.innerHTML = `
            <a class="nav-link dropdown-toggle d-flex align-items-center" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                <div class="rounded-circle bg-primary d-flex align-items-center justify-content-center me-2" style="width: 32px; height: 32px;">
                    <span class="text-white fw-bold">${user.name.charAt(0).toUpperCase()}</span>
                </div>
                <span>${user.name}</span>
            </a>
            <ul class="dropdown-menu dropdown-menu-end bg-dark border-secondary" aria-labelledby="navbarDropdown">
                <li><a class="dropdown-item text-light hover-primary" href="dashboard.html"><i class="fas fa-columns me-2"></i>Dashboard</a></li>
                <li><a class="dropdown-item text-light hover-primary" href="#"><i class="fas fa-cog me-2"></i>Settings</a></li>
                <li><hr class="dropdown-divider bg-secondary"></li>
                <li><a class="dropdown-item text-danger" href="#" onclick="Auth.logout()"><i class="fas fa-sign-out-alt me-2"></i>Logout</a></li>
            </ul>
        `;

        navbarNav.appendChild(userLi);
    }
}

// Initialize Auth check on page load
document.addEventListener('DOMContentLoaded', () => {
    // If we are on login or register page, redirect to dashboard if already logged in
    const path = window.location.pathname;
    if (path.includes('login.html') || path.includes('register.html')) {
        if (Auth.getCurrentUser()) {
            window.location.href = 'dashboard.html';
        }
    } else {
        Auth.checkAuth();
    }
});
