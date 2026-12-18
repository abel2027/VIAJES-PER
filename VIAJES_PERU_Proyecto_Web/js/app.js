document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const message = document.getElementById('formMessage');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    event.stopPropagation();
    form.classList.add('was-validated');
    if (!form.checkValidity()) {
      message.className = 'mt-3 alert alert-danger';
      message.textContent = 'Revisa los campos señalados antes de continuar.';
      return;
    }
    message.className = 'mt-3 alert alert-success';
    message.textContent = '¡Gracias! Tus datos son válidos. Esta demostración no envía ni guarda la solicitud.';
    form.reset();
    form.classList.remove('was-validated');
  });
});