const input = document.querySelector('.input');
const count = document.querySelector('.count');

let maxLength = 1000;
input.addEventListener('input', () => {
  let text = input.value.length;
  if(text <= 1000){
    count.textContent = maxLength - text;
    count.style.backgroundColor = '#333';
  } else {
    count.style.backgroundColor = '#d23545';
  }
});