//setTimeout()
const copyBtn = document.getElementById('copy-btn');
let copyTimerId = null;

copyBtn.addEventListener('click', () => {
    if (copyTimerId !== null) {
        clearTimeout(copyTimerId);
    }

    copyTimerId = setTimeout(() => {
        copyBtn.textContent = 'URLをコピー';
        copyBtn.classList.remove('is-copied');
        copyTimerId = null;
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


//clearTimeout / clearInterval
const timerId = setInterval(() => {
    console.log('実行');
}, 1000);

console.log(timerId);
clearInterval(timerId);
