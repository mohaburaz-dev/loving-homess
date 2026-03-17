let currentFontSize = 100;

function toggleDark() {
  document.body.classList.toggle("dark");
}

function increaseFont() {
  if (currentFontSize < 140) {
    currentFontSize += 10;
    document.body.style.fontSize = currentFontSize + "%";
  }
}

function decreaseFont() {
  if (currentFontSize > 80) {
    currentFontSize -= 10;
    document.body.style.fontSize = currentFontSize + "%";
  }
}

function changeReadableFont() {
  document.body.style.fontFamily = '"Arial", "Tahoma", sans-serif';
}

function resetFontStyle() {
  document.body.style.fontFamily = '"Tahoma", Arial, sans-serif';
}

function readText() {
  const text = document.body.innerText;
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "ar-SA";
  speech.rate = 1;
  speech.pitch = 1;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
}