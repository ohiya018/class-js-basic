const countdownDisplay = document.getElementById('countdown-display');
const countdownStatus = document.getElementById('countdown-status');
const countdownBtn = document.getElementById('countdown-btn');

let remainTime = 5;
let countdownId = null;

countdownBtn.addEventListener('click', () => {
    if (countdownId !== null) {
        return;
    }
    countdownId = setInterval(() => {
        remainTime--;
        countdownDisplay.textContent = remainTime;
        if (remainTime === 0) {
            clearInterval(countdownId);
            countdownId = null;

        }
    }, 1000);
    countdownStatus.textContent = '計測中...';
});
