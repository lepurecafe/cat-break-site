const copyButton = document.getElementById('copy');
const address = document.querySelector('.email a span');
const feedback = document.querySelector('[role=status]');
let resetCopy;
copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  clearTimeout(resetCopy);
  try {
    await navigator.clipboard.writeText(address.textContent);
    copyButton.classList.add('copied');
    feedback.className = 'visually-hidden';
    feedback.textContent = copyButton.dataset.success;
    resetCopy = setTimeout(() => {
      copyButton.classList.remove('copied');
      feedback.textContent = '';
    }, 2500);
  } catch {
    copyButton.classList.remove('copied');
    const range = document.createRange();
    range.selectNodeContents(address);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    feedback.className = 'manual';
    feedback.textContent = copyButton.dataset.error;
  }
});
