//setTimeout()
const copyBtn = document.getElementById('copy-btn');

copyBtn.addEventListener('click', () => {
    setTimeout(() => {
        copyBtn.textContent = 'URLをコピー';
        copyBtn.classList.remove('is-copied');
    }, 2000);

    copyBtn.textContent = 'コピーしました';
    copyBtn.classList.add('is-copied');
});


//setInterval()
const counterDisplay = document.getElementById('counter-display');
const counterStartBtn = document.getElementById('counter-start-btn');
let count = 0;

counterStartBtn.addEventListener('click', () => {
    setInterval(() => {
        count++;
        counterDisplay.textContent = `現在のカウント：${count}`;
    }, 1000);
});
