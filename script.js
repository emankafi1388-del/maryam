const cardNumber = document.getElementById('cardNumber');

cardNumber.addEventListener('click', () => {
    const text = cardNumber.innerText.replace(/\s/g, '');
    navigator.clipboard.writeText(text);

    cardNumber.classList.add('copied');
    cardNumber.innerText = '✓ کپی شد';

    setTimeout(() => {
        cardNumber.innerHTML = '<h3>6037 9972 6191 1615</h3>';
        cardNumber.classList.remove('copied');
    }, 1500);
});
