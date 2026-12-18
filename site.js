const form = document.getElementById('contact-form');

if (form) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        document.getElementById('form-status').textContent =
            'Форма проверена. В учебной версии сообщение не отправляется.';
    });
}
