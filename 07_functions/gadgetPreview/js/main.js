// gadgetPreview
console.log('gadgetPreview ready');

const gadgetBtn = document.querySelectorAll('.gadget-btn');
const gadgetTitle = document.getElementById('gadget-title');
const gadgetPrice = document.getElementById('gadget-price');
const openDetailBtn = document.getElementById('open-detail-btn');

const detailModal = document.getElementById('detail-modal');
const modalOverlay = document.getElementById('modal-overlay');
const closeIconBtn = document.getElementById('close-icon-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const modalGadgetTitle = document.getElementById('modal-gadget-title');
const modalGadgetDesc = document.getElementById('modal-gadget-desc');

const gadgetTitles = [
    'ワイヤレスイヤホン',
    'スマートウォッチ',
    'モバイルバッテリー'
];

const gadgetPrices = [
    '12,800円',
    '24,500円',
    '4,980円'
];

const gadgetDescs = [
    'ノイズキャンセリング機能を搭載し、最大24時間再生可能なコンパクトモデルです。',
    '毎日の歩数や睡眠を自動で記録し、通知も手元で確認できる軽量モデルです。',
    'スマートフォンを約3回フル充電できる大容量と急速充電に対応しています。'
];

let currentGadgetIndex = 0;

//動的にテキストを挿入
for (let i = 0; i < gadgetBtn.length; i++) {
    gadgetBtn[i].textContent = gadgetTitles[i];
}

const showGarget = (index) => {
    currentGadgetIndex = index;
    gadgetTitle.textContent = gadgetTitles[index];
    gadgetPrice.textContent = gadgetPrices[index];

    for (let i = 0; i < gadgetBtn.length; i++) {
        gadgetBtn[i].classList.remove('is-active');
    }
    gadgetBtn[index].classList.add('is-active');
}

for (let i = 0; i < gadgetBtn.length; i++) {
    gadgetBtn[i].addEventListener('click', () => {
        showGarget(i);
    });
}

const openModal = () => {
    modalGadgetTitle.textContent = gadgetTitles[currentGadgetIndex];
    modalGadgetDesc.textContent = gadgetDescs[currentGadgetIndex];
    detailModal.classList.add('is-open');
};

const closeModal = () => {
    detailModal.classList.remove('is-open');
};

openDetailBtn.addEventListener('click', openModal);

closeIconBtn.addEventListener('click', () => {
    closeModal();
});

closeModalBtn.addEventListener('click', () => {
    closeModal();
});

modalOverlay.addEventListener('click', () => {
    closeModal();
});
