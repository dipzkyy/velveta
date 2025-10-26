import { supabase } from './supabase.js'

// Ambil data pengguna
const session = JSON.parse(localStorage.getItem('session'))
if (session) {
  const userId = session.user.id
  const { data, error } = await supabase.from('profiles').select('username').eq('id', userId).single()
  if (data) {
    document.getElementById('welcome').innerText = `Halo, ${data.username}! 💜`
  }
}

// Logout
document.getElementById('logoutBtn').onclick = async () => {
  await supabase.auth.signOut()
  localStorage.removeItem('session')
  window.location.href = 'login.html'
}
