const mood = document.querySelectorAll('.mood-btn');
const moodLog = document.getElementById('log-list');

mood.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        const li = document.createElement('li');

        const today = new Date();
        const dateString = today.toLocaleDateString('en-IN', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
        if (index === 0) {
            li.textContent = `happi happi happi — ${dateString}1`;
            alert('AMAZING');
        } else if (index === 1) {
            li.textContent = `I'm okay — ${dateString}`;
            alert(`you'll be fine`);
        } else if (index === 2) {
            li.textContent = 'today is worst';
            alert(`dw tmrw everything is going to be fine`);
        } else {
            li.textContent = `I'm angry`;
            alert('take a deep breath');

            setTimeout(() => alert('inhale'), 1000);
            setTimeout(() => alert('exhale'), 5000);
        }
        moodLog.appendChild(li);
    })
});

