 const questions = [
    "Hey you, beautiful soul! 🌸",
    "Wishing you the biggest slice of happy today! 🎁",
    "Wish You endless happines 🧸",
    "Dreaming of magical moments ✨",
    "Wishing you success and happiness in your future. 🖤"
  ];

  const stickers = [
    "https://cdn.pixabay.com/animation/2026/01/26/01/08/01-08-00-669_512.gif",//hearts
    "https://cdn.pixabay.com/animation/2022/10/13/17/04/17-04-49-638_512.gif",//cake
    "https://cdn.pixabay.com/animation/2023/11/01/09/27/09-27-12-411_512.gif",//pikachu
    "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExaHRoanc5OWN2enBxbWQ2dW53eDkzeGZjaTE5ZjRiNGk4amYzZGw1NyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/vGLsO1IE6Fyww/giphy.gif",//gil
    "https://i.pinimg.com/1200x/04/e5/e0/04e5e05ea33586d81c61fa9a63dd2e1b.jpg"
  ];

  let index = 0;
  const question = document.getElementById('question');
  const sticker = document.getElementById('sticker');
  const final = document.getElementById('final');
  const nextBtn = document.getElementById('nextBtn');

  function showStep() {
    if (index < questions.length) {
      question.textContent = questions[index];
      sticker.src = stickers[index];
      sticker.classList.remove('hidden');
    } else {
      question.classList.add('hidden');
      sticker.classList.add('hidden');
      final.classList.remove('hidden');
      nextBtn.style.display = 'none';
    }
    index++;
  }

  nextBtn.addEventListener('click', showStep);

  // Start with first question
  showStep();

 // Generate multiple hearts dynamically
  for (let i = 0; i < 60; i++) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (5 + Math.random() * 5) + 's';
    heart.style.animationDelay = (Math.random() * 5) + 's';
    document.body.appendChild(heart);
  }