import { supabase } from './supabase.js'

// Ambil data pengguna
const session = JSON.parse(localStorage.getItem('session'))
if (session) {
  const userId = session.user.id
  const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single()
  if (data) {
    document.getElementById('username').innerText = data.username
    document.getElementById('email').innerText = data.email
  }
}

// Ganti bahasa
document.getElementById('language').onchange = (e) => {
  localStorage.setItem('lang', e.target.value)
  alert('Bahasa diubah ke: ' + e.target.options[e.target.selectedIndex].text)
}

// Ganti tema
document.getElementById('theme').onchange = (e) => {
  const mode = e.target.value
  document.body.style.background = mode === 'dark' ? '#1c1c1c' : '#f5f0fa'
  document.body.style.color = mode === 'dark' ? '#fff' : '#333'
  localStorage.setItem('theme', mode)
}

// Update akun
document.getElementById('updateBtn').onclick = async () => {
  const newUsername = document.getElementById('newUsername').value.trim()
  const newEmail = document.getElementById('newEmail').value.trim()
  const newPassword = document.getElementById('newPassword').value.trim()

  if (newUsername) {
    await supabase.from('profiles').update({ username: newUsername }).eq('id', session.user.id)
  }
  if (newEmail) {
    await supabase.auth.updateUser({ email: newEmail })
  }
  if (newPassword) {
    await supabase.auth.updateUser({ password: newPassword })
  }

  alert('Perubahan berhasil disimpan!')
  location.reload()
}

// Logout
document.getElementById('logoutBtn').onclick = async () => {
  await supabase.auth.signOut()
  localStorage.removeItem('session')
  window.location.href = 'login.html'
}
