import { supabase } from './supabase.js'

const loginForm = document.getElementById('loginForm')
const registerForm = document.getElementById('registerForm')
const showLogin = document.getElementById('showLogin')
const showRegister = document.getElementById('showRegister')

// Toggle UI
showLogin.onclick = () => {
  loginForm.classList.add('active')
  registerForm.classList.remove('active')
  showLogin.classList.add('active')
  showRegister.classList.remove('active')
}
showRegister.onclick = () => {
  loginForm.classList.remove('active')
  registerForm.classList.add('active')
  showLogin.classList.remove('active')
  showRegister.classList.add('active')
}

// Toast Notification
function showToast(message, type = 'success') {
  const toast = document.createElement('div')
  toast.className = `toast ${type}`
  toast.innerText = message
  document.body.appendChild(toast)
  setTimeout(() => toast.classList.add('show'), 100)
  setTimeout(() => {
    toast.classList.remove('show')
    setTimeout(() => toast.remove(), 300)
  }, 3000)
}

// Login
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault()
  const email = document.getElementById('email').value.trim()
  const password = document.getElementById('password').value.trim()
  const remember = document.getElementById('rememberMe').checked

  if (!email.includes('@')) return showToast('Email tidak valid', 'error')
  if (password.length < 6) return showToast('Password minimal 6 karakter', 'error')

  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) {
    showToast(error.message, 'error')
  } else {
    if (remember) {
      localStorage.setItem('session', JSON.stringify(data.session))
    }
    showToast('Login berhasil!', 'success')
    setTimeout(() => window.location.href = 'index.html', 1000)
  }
})

// Register
registerForm.addEventListener('submit', async (e) => {
  e.preventDefault()
  const email = document.getElementById('reg-email').value.trim()
  const password = document.getElementById('reg-password').value.trim()
  const username = document.getElementById('reg-username').value.trim()

  if (!email.includes('@')) return showToast('Email tidak valid', 'error')
  if (password.length < 6) return showToast('Password minimal 6 karakter', 'error')
  if (username.length < 3) return showToast('Nama pengguna terlalu pendek', 'error')

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { username }
    }
  })

  if (error) {
    showToast(error.message, 'error')
  } else {
    showToast('Registrasi berhasil! Silakan login.', 'success')
    showLogin.click()
  }
}
)
