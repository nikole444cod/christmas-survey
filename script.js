function createSnowflakes() {
    const snowflakesContainer = document.querySelector('.snowflakes');
    const snowflakeCount = 50;

    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.innerHTML = '❅';
        snowflake.style.left = Math.random() * 100 + 'vw';
        snowflake.style.animationDuration = Math.random() * 3 + 2 + 's';
        snowflake.style.opacity = Math.random();
        snowflake.style.fontSize = Math.random() * 10 + 10 + 'px';
        snowflakesContainer.appendChild(snowflake);
    }
}

const style = document.createElement('style');
style.textContent = `
    .snowflake {
        position: fixed;
        top: -10px;
        color: #fff;
        user-select: none;
        pointer-events: none;
        z-index: 0;
        animation: fall linear infinite;
    }
    @keyframes fall {
        to { transform: translateY(105vh); }
    }
`;
document.head.appendChild(style);

const form = document.getElementById('surveyForm');
const statusDiv = document.getElementById('form-status');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = form.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Sending... 🎅';
    submitBtn.disabled = true;
    statusDiv.textContent = '';

    const formData = new FormData(form);

    try {
        const response = await fetch(form.action, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            statusDiv.style.color = '#4fc3f7';
            statusDiv.textContent = 'Thank you! Your answers have been sent. Merry Christmas! 🎄';
            form.reset();
        } else {
            const data = await response.json();
            statusDiv.style.color = '#ff4d6d';
            statusDiv.textContent = 'Oops! There was a problem: ' + (data.errors ? data.errors.map(err => err.message).join(', ') : 'Please try again.');
        }
    } catch (error) {
        statusDiv.style.color = '#ff4d6d';
        statusDiv.textContent = 'Network error. Please check your connection and try again.';
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});

document.addEventListener('DOMContentLoaded', createSnowflakes);