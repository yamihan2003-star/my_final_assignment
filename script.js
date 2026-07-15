// =========================================================
// script.js — shared logic for contact form validation,
// BMI trivia calculator, and mini quiz interaction
// =========================================================

/* ---------- Contact form validation (all pages) ---------- */
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');

      const nameError = document.getElementById('name-error');
      const emailError = document.getElementById('email-error');
      const messageError = document.getElementById('message-error');
      const status = document.getElementById('form-status');

      // reset errors
      nameError.textContent = '';
      emailError.textContent = '';
      messageError.textContent = '';
      status.textContent = '';
      status.className = 'form-status';

      let valid = true;

      if (name.value.trim().length < 2) {
        nameError.textContent = 'Please enter your name.';
        valid = false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email.value.trim())) {
        emailError.textContent = 'Please enter a valid email address.';
        valid = false;
      }

      if (message.value.trim().length < 5) {
        messageError.textContent = 'Message should be at least 5 characters.';
        valid = false;
      }

      if (!valid) {
        status.textContent = 'Please fix the errors above.';
        status.className = 'form-status error';
        return;
      }

      status.textContent = 'Thanks! Your message has been received.';
      status.className = 'form-status success';
      form.reset();
    });
  }

  /* ---------- BMI Calculator (trivia page) ---------- */
  const bmiBtn = document.getElementById('bmi-btn');
  if (bmiBtn) {
    bmiBtn.addEventListener('click', function () {
      const heightInput = document.getElementById('height');
      const weightInput = document.getElementById('weight');
      const bmiError = document.getElementById('bmi-error');
      const resultBox = document.getElementById('bmi-result');
      const bmiValue = document.getElementById('bmi-value');
      const bmiBadge = document.getElementById('bmi-badge');
      const bmiNote = document.getElementById('bmi-note');

      bmiError.textContent = '';
      resultBox.classList.remove('show');

      const heightCm = parseFloat(heightInput.value);
      const weightKg = parseFloat(weightInput.value);

      if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) {
        bmiError.textContent = 'Please enter a valid height and weight.';
        return;
      }

      const heightM = heightCm / 100;
      const bmi = weightKg / (heightM * heightM);
      const rounded = bmi.toFixed(1);

      let category, note;
      if (bmi < 18.5) {
        category = 'Underweight';
        note = 'BMI below 18.5. Consider speaking with a doctor about healthy weight gain.';
      } else if (bmi < 25) {
        category = 'Normal';
        note = 'BMI between 18.5 and 24.9 — within the typical healthy range.';
      } else if (bmi < 30) {
        category = 'Overweight';
        note = 'BMI between 25 and 29.9.';
      } else {
        category = 'Obese';
        note = 'BMI of 30 or above.';
      }

      bmiValue.textContent = rounded;
      bmiBadge.textContent = category;
      bmiBadge.className = 'badge ' + category;
      bmiNote.textContent = note;
      resultBox.classList.add('show');
    });
  }

  /* ---------- Mini trivia quiz (trivia page) ---------- */
  const options = document.querySelectorAll('.trivia-mini .opt');
  if (options.length) {
    const feedback = document.getElementById('trivia-feedback');
    options.forEach(function (btn) {
      btn.addEventListener('click', function () {
        options.forEach(function (b) {
          b.classList.remove('correct', 'wrong');
          b.disabled = true;
        });

        if (btn.dataset.correct === 'true') {
          btn.classList.add('correct');
          feedback.textContent = 'Correct! display: flex creates a flexible single-axis layout.';
        } else {
          btn.classList.add('wrong');
          document.querySelector('.trivia-mini .opt[data-correct="true"]').classList.add('correct');
          feedback.textContent = 'Not quite — the correct answer is highlighted in green.';
        }
      });
    });
  }
});
