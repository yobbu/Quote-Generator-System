const API_URL = "http://127.0.0.1:8000";

// Handle Login
async function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        if (response.ok) {
            const data = await response.json();
            // Save user details to browser storage
            localStorage.setItem('pacificUser', data.username);
            localStorage.setItem('pacificRole', data.role);
            localStorage.setItem('pacificEmail', data.email);

            // Redirect based on role
            if (data.role === 'admin') {
                window.location.href = 'admin_dashboard.html';
            } else {
                window.location.href = 'user_quote.html';
            }
        } else {
            alert("Login failed! Please check your credentials.");
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Server error. Is the backend running?");
    }
}

// Handle Logout
function logout() {
    localStorage.removeItem('pacificUser');
    localStorage.removeItem('pacificRole');
    localStorage.removeItem('pacificEmail');
    window.location.href = 'login.html';
}

// Check if user is logged in (use this at the top of protected pages)
function checkAuth() {
    const user = localStorage.getItem('pacificUser');
    if (!user) {
        window.location.href = 'login.html';
    }
    return user;
}