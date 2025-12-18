const message = `I don’t know what you’re going through right now, but I just want you to know that you’re not alone.\n\nTough days don’t last forever, even when they feel endless. Whatever it is, you’re stronger than you think — stronger than you realize —
and brighter days are quietly making their way to you.\n\nPlease hang in there, be kind to yourself, and remember that it’s okay to take things one step at a time.\n\nI believe in you, always. You’re doing better than you might realize, and no matter what, you’ve got this 🤍`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
