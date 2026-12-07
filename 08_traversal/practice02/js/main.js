// 08_DOMトラバーサルとイベント委譲
console.log('practice02 ready');


const fontSwitcher = document.getElementById('font-switcher');

fontSwitcher.addEventListener('click', (e) => {
    console.log(e.target);
    console.log(e.currentTarget);
});
