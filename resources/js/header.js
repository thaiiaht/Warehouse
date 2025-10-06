
// login
export function openLogin() {
  document.getElementById('loginModal').style.display = 'block';
}
export function closeLogin() {
  document.getElementById('loginModal').style.display = 'none';
}

const sidebar = document.getElementById("side-bar");
const menuBtn = document.getElementById("menu-btn");

// toggle sidebar
menuBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // ngăn chặn click lan ra ngoài
  sidebar.classList.toggle("active");
});

// click ngoài sidebar thì đóng
document.addEventListener("click", (e) => {
  if (sidebar.classList.contains("active") && 
      !sidebar.contains(e.target) && 
      !menuBtn.contains(e.target)) {
    sidebar.classList.remove("active");
  }
});

if (window.loginForm) {
document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault()

  const email = document.getElementById('email').value
  const password = document.getElementById('password').value
  console.log("Login with:", email, password)

    const res = await fetch('/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
        redirect: 'manual',
    })

        if (!res.ok) {
            console.log("❌ LOGIN FAILED - HTTP error")
            alert(`Email hoặc mật khẩu không đúng!`)
            return
        }

    alert('Đăng nhập thành công!')
    document.getElementById('loginModal').style.display = 'none';
    await window.location.reload()

})
}

// LOGOUT
document.addEventListener('click', async (e) => {
  if (e.target.matches('#logoutBtn')) {
    e.preventDefault()
    const res = await fetch('/auth/logout', {
      method: 'POST',
      credentials: 'include'
    })
    if (res.ok) {
      alert('Logout thành công !')
      window.location.reload()
    } else {
      console.error('Logout failed', res.status)
    }
  }
})





// register
export function openRegister() {
  document.getElementById('registerModal').style.display = 'block';
}
export function closeRegister() {
  document.getElementById('registerModal').style.display = 'none';
}

if ( window.registerForm) {
document.getElementById('registerForm').addEventListener('submit', async (e) => {
  e.preventDefault()
  const fullName = document.getElementById('fullName').value
  const email = document.getElementById('emailR').value
  const password = document.getElementById('passwordR').value
  console.log("register with:", email, password)
  const res = await fetch('/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, email, password }),
      redirect: 'manual',
  })
  const data = await res.json()
      if (!res.ok) {
          console.log("❌ LOGIN FAILED - HTTP error")
          alert( data.messages || 'hãy thử lại')
          return
      }
      else {
          alert('Đăng ký thành công!')
           document.getElementById('loginModal').style.display = 'none';
          await window.location.reload()
      }
})
}




document.getElementById('loginDiv').style.display = 'block';
document.getElementById('registerDiv').style.display = 'block';



window.openLogin = openLogin
window.closeLogin = closeLogin
window.openRegister = openRegister
window.closeRegister = closeRegister
