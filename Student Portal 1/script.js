// script.js - Handles registration, login, dashboard logic for Student Portal

// Utility functions
function getUsers() {
    // Retrieve users from localStorage, or return empty array if none
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
    // Save users array to localStorage
    localStorage.setItem('users', JSON.stringify(users));
}

function getCurrentUser() {
    // Get current user from sessionStorage
    const user = sessionStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

function setCurrentUser(user) {
    // Set current user in sessionStorage
    sessionStorage.setItem('currentUser', JSON.stringify(user));
}

function clearCurrentUser() {
    // Clear current user session
    sessionStorage.removeItem('currentUser');
}

// Update username field label based on selected role
function updateUsernameField() {
    const role = document.getElementById('role').value;
    const usernameField = document.getElementById('regUsername');
    
    if (role) {
        usernameField.placeholder = 'User ID (9 digits)';
    } else {
        usernameField.placeholder = 'User ID (9 digits)';
    }
}

// Registration logic
function handleRegistration(event) {
    event.preventDefault();
    
    const fullName = document.getElementById('regFullName').value.trim();
    const username = document.getElementById('regUsername').value.trim();
    const password = document.getElementById('regPassword').value;
    const role = document.getElementById('role').value;
    const errorMessage = document.getElementById('regErrorMessage');
    
    // Validation
    if (!fullName || !username || !password || !role) {
        errorMessage.textContent = 'All fields are required.';
        return;
    }
    
    if (fullName.length < 3) {
        errorMessage.textContent = 'Full name must be at least 3 characters.';
        return;
    }
    
    if (!/^\d{9}$/.test(username)) {
        errorMessage.textContent = 'Student number must be exactly 9 digits.';
        return;
    }
    
    if (password.length < 6) {
        errorMessage.textContent = 'Password must be at least 6 characters.';
        return;
    }
    
    // Check if student number already exists
    const users = getUsers();
    if (users.some(user => user.username === username)) {
        errorMessage.textContent = 'Student number already exists.';
        return;
    }
    
    // Add new user with fullName
    users.push({ fullName, username, password, role });
    saveUsers(users);
    
    // Clear form and show success
    document.getElementById('registerForm').reset();
    errorMessage.textContent = '';
    alert('Registration successful! You can now login.');
}

// Login logic
function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('errorMessage');
    
    // Get users and check credentials
    const users = getUsers();
    const user = users.find(u => u.username === username && u.password === password);
    
    if (!user) {
        errorMessage.textContent = 'Invalid username or password.';
        return;
    }
    
    // Set session and redirect
    setCurrentUser(user);
    window.location.href = 'dashboard.html';
}

// Dashboard logic
function loadDashboard() {
    const user = getCurrentUser();
    
    if (!user) {
        // No session, redirect to login
        window.location.href = 'index.html';
        return;
    }
    
    // Display welcome message with fullName if available
    const displayName = user.fullName || user.username;
    document.getElementById('welcomeMessage').textContent = `Welcome, ${displayName}`;
    
    // Display user info in header
    document.getElementById('userDisplayName').textContent = `${displayName}`;
    const avatarElement = document.getElementById('userRole');
    avatarElement.textContent = user.role.charAt(0).toUpperCase();
    avatarElement.title = user.role;
    
    // Show role-based content and sidebar options
    if (user.role === 'Admin') {
        document.getElementById('adminContent').style.display = 'block';
        document.getElementById('adminLink').style.display = 'flex';
        loadUserList();
    } else if (user.role === 'Teacher') {
        document.getElementById('teacherContent').style.display = 'block';
    } else if (user.role === 'Student') {
        document.getElementById('studentContent').style.display = 'block';
    }
}

function loadUserList() {
    const users = getUsers();
    const userList = document.getElementById('userList');
    userList.innerHTML = '';
    
    users.forEach(user => {
        const li = document.createElement('li');
        const fullName = user.fullName || 'N/A';
        li.textContent = `${user.username} - ${fullName} (${user.role})`;
        userList.appendChild(li);
    });
}

// Helpers to show/hide sections
function hideAllRoleContent() {
    const roleContents = document.querySelectorAll('.role-content');
    roleContents.forEach(el => el.style.display = 'none');
    const generic = document.getElementById('genericSection');
    if (generic) generic.style.display = 'none';
    const access = document.getElementById('accessDenied');
    if (access) access.style.display = 'none';
}

// Handle sidebar navigation clicks with RBAC enforcement
function handleNavClick(e) {
    e.preventDefault();
    const link = e.currentTarget;
    const target = link.getAttribute('data-target');
    const rolesAttr = link.getAttribute('data-roles');
    const allowedRoles = rolesAttr ? rolesAttr.split(',').map(r => r.trim()) : [];
    const user = getCurrentUser();

    if (!user) {
        window.location.href = 'index.html';
        return;
    }

    // If no roles specified, allow
    const isAllowed = allowedRoles.length === 0 || allowedRoles.includes(user.role);

    hideAllRoleContent();

    if (!isAllowed) {
        const access = document.getElementById('accessDenied');
        if (access) access.style.display = 'block';
        return;
    }

    // Allowed: show corresponding section
    if (target === 'admin') {
        const admin = document.getElementById('adminContent');
        if (admin) admin.style.display = 'block';
    } else if (target === 'dashboard') {
        // Show role-specific dashboard area
        loadDashboard();
    } else if (target === 'enrolled' || target === 'grades' || target === 'checklist' || target === 'schedule' || target === 'handbook' || target === 'forms') {
        const generic = document.getElementById('genericSection');
        const title = document.getElementById('genericTitle');
        const content = document.getElementById('genericContent');
        if (generic && title && content) {
            title.textContent = link.textContent.trim();
            content.textContent = `This is a placeholder view for ${link.textContent.trim()}. Access granted for your role.`;
            generic.style.display = 'block';
        }
    }
}

function handleLogout() {
    clearCurrentUser();
    window.location.href = 'index.html';
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Registration form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegistration);
        
        // Role change listener to update username field
        const roleSelect = document.getElementById('role');
        if (roleSelect) {
            roleSelect.addEventListener('change', updateUsernameField);
        }
    }
    
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Dashboard
    if (window.location.pathname.includes('dashboard.html')) {
        loadDashboard();
        document.getElementById('logoutBtn').addEventListener('click', handleLogout);
        
        // Attach RBAC-enabled listeners to sidebar nav items
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            // Skip logout button as it has its own handler
            if (item.id === 'logoutBtn') return;
            item.addEventListener('click', handleNavClick);
        });
    }
});

/*
SECURITY LIMITATIONS:
- localStorage is not secure: Data is stored in plain text and can be accessed via browser dev tools.
- No encryption: Passwords are stored in plain text, making them vulnerable.
- Can be bypassed: Users can manually edit localStorage or sessionStorage to impersonate others.
- No server-side validation: All logic is client-side and can be manipulated.
- Session management: Using sessionStorage, but it's client-side and not tamper-proof.
*/