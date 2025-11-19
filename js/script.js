document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('loginForm');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const toggle = document.getElementById('togglePwd');

  function validateEmail(v){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  toggle.addEventListener('click', ()=>{
    const isPwd = password.getAttribute('type') === 'password';
    password.setAttribute('type', isPwd ? 'text' : 'password');
    toggle.textContent = isPwd ? 'Hide' : 'Show';
  });

  form.addEventListener('submit', function(e){
    e.preventDefault();
    let ok = true;
    // clear errors
    form.querySelectorAll('.error').forEach(el => el.textContent = '');

    if(!email.value.trim()){ ok = false; email.nextElementSibling.textContent = 'Email is required'; }
    else if(!validateEmail(email.value.trim())){ ok = false; email.nextElementSibling.textContent = 'Enter a valid email'; }

    if(!password.value.trim()){ ok = false; password.parentElement.nextElementSibling.textContent = 'Password is required'; }
    else if(password.value.length < 6){ ok = false; password.parentElement.nextElementSibling.textContent = 'Password must be 6+ chars'; }

    if(!ok) return;

    // Fake successful login flow
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true; submitBtn.textContent = 'Signing in...';
    setTimeout(()=>{
      submitBtn.disabled = false; submitBtn.textContent = 'Sign In';
      alert('Signed in successfully (demo)');
      form.reset();
    }, 900);
  });
});
