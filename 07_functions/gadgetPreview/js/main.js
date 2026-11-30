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

const openModal = () => {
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


const modalGadgetTitles = [
    'ワイヤレスイヤホン',
    'スマートウォッチ',
    'モバイルバッテリー'
];

const modalGadgetDescs = [
    '12,800円',
    '24,500円',
    '4,980円'
];

let currentGadgetIndex = 0;

const showGarget = (index) => {
    gadgetTitle.textContent = modalGadgetTitles[index];
    gadgetPrice.textContent = modalGadgetDescs[index];

    for (let i = 0; i < gadgetBtn.length; i++) {
        gadgetBtn[i].classList.remove('is-active');
    }
    gadgetBtn[index].classList.add('is-active');

    currentGadgetIndex = index;
}

for (let i = 0; i < gadgetBtn.length; i++) {
    gadgetBtn[i].addEventListener('click', () => {
        showGarget(i);
    });
}
