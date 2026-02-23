const shipmentCards = document.querySelectorAll('.shipment-card');

shipmentCards.forEach(card => {
    const progressFill = card.querySelector('.progress-fill');
    const btn = card.querySelector('.update-btn');
    let progress = 0;

    btn.addEventListener('click', () => {
        if (progress < 100) {
            progress += Math.floor(Math.random() * 25) + 10; // increase 10-35%
            if (progress > 100) progress = 100;
            progressFill.style.width = progress + '%';
        }
    });
});