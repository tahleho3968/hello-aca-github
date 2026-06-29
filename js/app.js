document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('toggleBtn');
    const message = document.getElementById('message');

    console.log('ACA just taught me about continuous integration and continuous deployment.');

    button.addEventListener('click', function() {
        if (message.style.display === 'none') {
            message.style.display = 'block';
            button.textContent = 'Hide Message';
        } else {
            message.style.display = 'none';
            button.textContent = 'Toggle Message';
        }
    });
});