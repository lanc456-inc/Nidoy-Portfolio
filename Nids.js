// script.js
document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Very simple form feedback (you can make it send email later)
  const form = document.getElementById('contact-form');
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Thanks for reaching out! (This is just a demo - message not really sent)");
    form.reset();
  });
});