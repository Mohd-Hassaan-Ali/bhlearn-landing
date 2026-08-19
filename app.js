document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('demo-form').addEventListener('submit', async function(e) {
  e.preventDefault();
  const btn = document.getElementById('submit-btn') || this.querySelector('button[type=submit]');
  const errEl = document.getElementById('form-error');
  const successEl = document.getElementById('form-success');

  const name     = document.getElementById('f-name').value.trim();
  const school   = document.getElementById('f-school').value.trim();
  const phone    = document.getElementById('f-phone').value.trim();
  const email    = document.getElementById('f-email').value.trim();
  const students = document.getElementById('f-students').value;

  if (!name || !school || !phone || !email) {
    errEl.textContent = 'Please fill all required fields.';
    errEl.style.display = 'block';
    return;
  }

  btn.textContent = 'Sending...';
  btn.disabled = true;
  errEl.style.display = 'none';

  try {
    const res = await fetch('https://formspree.io/f/xpwzgvqk', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ name, school, phone, email, students }),
    });

    if (res.ok) {
      document.getElementById('demo-form').style.display = 'none';
      successEl.style.display = 'block';
    } else {
      throw new Error('Failed');
    }
  } catch {
    errEl.textContent = 'Could not send. Please WhatsApp us directly at +91 98499 09574.';
    errEl.style.display = 'block';
    btn.textContent = '🚀 Book My Free Demo';
    btn.disabled = false;
  }
});
