// script.js

function updateNav() {
    const loggedIn = sessionStorage.getItem('username');
    document.getElementById('loginLink').style.display  = loggedIn ? 'none' : 'inline-block';
    document.getElementById('logoutLink').style.display = loggedIn ? 'inline-block' : 'none';
    document.getElementById('dashLink').style.display   = loggedIn ? 'inline-block' : 'none';
  }
  
  // Require login to view protected pages
  function requireLogin() {
    if (!sessionStorage.getItem('username')) {
      window.location = 'login.html';
    }
  }
  
  // Load dashboard posts (same as before)
  function loadDashboard() {
    requireLogin();
    document.getElementById('postLink').style.display = sessionStorage.getItem('username') === 'admin'
      ? 'inline-block' : 'none';
    const posts = JSON.parse(sessionStorage.getItem('posts')||'[]');
    const out = posts.map(p => `
      <div class="card">
        <strong>${p.type.toUpperCase()}:</strong> ${p.title}
        <p>${p.body}</p>
      </div>`).join('') || '<p>No posts yet.</p>';
    document.getElementById('posts').innerHTML = out;
  }
  
  window.addEventListener('DOMContentLoaded', () => {
    updateNav();
    const page = location.pathname.split('/').pop();
  
    // script.js

function getCurrentUser() {
    return JSON.parse(localStorage.getItem("currentUser"));
  }
  
  function logoutUser() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  }
  
  function updateNavbar() {
    const currentUser = getCurrentUser();
    const loginLink = document.getElementById("loginLink");
    const regLink = document.getElementById("regLink");
    const logoutLink = document.getElementById("logoutLink");
  
    if (currentUser) {
      loginLink.style.display = "none";
      regLink.style.display = "none";
      logoutLink.style.display = "inline";
    } else {
      loginLink.style.display = "inline";
      regLink.style.display = "inline";
      logoutLink.style.display = "none";
    }
  }
  
  document.addEventListener("DOMContentLoaded", updateNavbar);
  
  
    // DASHBOARD
    if (page === 'dashboard.html') {
      loadDashboard();
    }
  
    // POST (admin only)
    if (page === 'post.html') {
      requireLogin();
      if (sessionStorage.getItem('username') !== 'admin') {
        return window.location = 'dashboard.html';
      }
      document.getElementById('postForm').addEventListener('submit', e => {
        e.preventDefault();
        const type  = document.getElementById('type').value;
        const title = document.getElementById('title').value.trim();
        const body  = document.getElementById('body').value.trim();
        if (!title||!body) {
          return document.getElementById('postErr').textContent = 'All fields required.';
        }
        const posts = JSON.parse(sessionStorage.getItem('posts')||'[]');
        posts.unshift({ type, title, body });
        sessionStorage.setItem('posts', JSON.stringify(posts));
        window.location = 'dashboard.html';
      });
    }
  
    // LOGOUT
    if (page === 'logout.html') {
      sessionStorage.clear();
      window.location = 'index.html';
    }
  });
  