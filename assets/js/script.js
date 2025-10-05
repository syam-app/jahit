  // ===== Typing Effect =====
  const typingText = document.getElementById("typingText");
  const words = [
    "Berkelas",
    "Rapi & Presisi",
    "Dengan Detail Sempurna",
    "Untuk Segala Gaya",
    "Yang Meningkatkan Kepercayaan Diri",
    "Custom Sesuai Keinginan Anda",
    "yang Bernilai Seni",
    "Profesional & Elegan"
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 100;
  const eraseSpeed = 50;
  const delayBetweenWords = 2000;

  function type() {
    const currentWord = words[wordIndex];
    if (!isDeleting && charIndex < currentWord.length) {
      typingText.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      setTimeout(type, typingSpeed);
    } else if (isDeleting && charIndex > 0) {
      typingText.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      setTimeout(type, eraseSpeed);
    } else {
      if (!isDeleting) {
        isDeleting = true;
        setTimeout(type, delayBetweenWords);
      } else {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(type, 300);
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => type());



  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImage = document.getElementById('lightboxImage');

  document.querySelectorAll('.portfolio-item').forEach(item => {
    item.addEventListener('click', function() {
      const imgSrc = this.getAttribute('data-bs-img');
      lightboxImage.src = imgSrc;
    });
  });
  
