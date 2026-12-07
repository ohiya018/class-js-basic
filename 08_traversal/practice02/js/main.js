// 08_DOMトラバーサルとイベント委譲
console.log('practice01 ready');


const memoBtn = document.querySelectorAll('.memo-btn');

for (let i = 0; i < memoBtn.length; i++) {
    memoBtn[i].addEventListener('click', () => {
        memoBtn[i].parentElement.classList.toggle('is-active');
        memoBtn[i].nextElementSibling.classList.toggle('is-visible');
    });
};

const faqQuestionBtn = document.querySelectorAll('.faq-question');

for (let i = 0; i < faqQuestionBtn.length; i++) {
    faqQuestionBtn[i].addEventListener('click', () => {
        faqQuestionBtn[i].closest('.faq-item').classList.toggle('is-open');
    });
};
