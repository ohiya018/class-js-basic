let count = 0;
while (count < 3) {
    console.log(count);
    count++;
}
console.log('カウント終了');

let dice = 0;
while (dice !== 6) {
    dice = Math.floor(Math.random() * 6) + 1;
    console.log(`出た目:${dice}`);
}
console.log('6が出たので終了しました');

drawuntilBtn = document.getElementById('draw-until-btn');
drawLog = document.getElementById('draw-log');

drawuntilBtn.addEventLister('click', () => {

});
