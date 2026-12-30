// FRONT END logic (JavaScript): sends the form to the server without reloading the page.
const form = document.getElementById('reserve-form');
const message = document.getElementById('form-message');

// Don't allow booking dates in the past
form.date.min = new Date().toISOString().split('T')[0];

form.addEventListener('submit', async (event) => {
  event.preventDefault(); // stop the normal page reload
  const data = Object.fromEntries(new FormData(form));
  message.textContent = 'Booking...';
  try {
    const response = await fetch('/api/reserve', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    message.textContent = result.message;
    if (response.ok) form.reset();
  } catch (error) {
    message.textContent = 'Could not reach the server. Is it running?';
  }
});
