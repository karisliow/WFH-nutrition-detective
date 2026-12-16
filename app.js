const cases = [
  {
    tag: 'Case file 01 · Protein',
    title: 'The Plain Porridge Puzzle',
    avatar: '👴🏻',
    speech: '“My breakfast is usually plain porridge with preserved vegetables. It is light and easy to eat!”',
    clues: [
      ['🍚', 'Mostly porridge'],
      ['🥬', 'Preserved vegetables'],
      ['💪', 'Wants to stay strong']
    ],
    question: 'Which addition would make Uncle Lim’s breakfast more balanced?',
    answers: [
      { icon: '🥚', title: 'Egg and tofu', note: 'Add them to the porridge', correct: true },
      { icon: '🍚', title: 'Another bowl of porridge', note: 'A larger portion of the same food' },
      { icon: '🥨', title: 'More preserved vegetables', note: 'Add extra salty toppings' }
    ],
    explanation: 'Egg and tofu add protein to a breakfast that is otherwise mainly carbohydrate.',
    learning: '<strong>Detective note:</strong> Older adults should include protein-rich food in every main meal. Protein supports muscle mass, strength and everyday function.'
  },
  {
    tag: 'Case file 02 · Fibre + fluid',
    title: 'The Slow-Moving Mystery',
    avatar: '👵🏻',
    speech: '“I would like to support more regular bowel habits, but I mostly eat white bread and rarely drink water.”',
    clues: [
      ['🍞', 'Mostly refined grains'],
      ['🚫🍎', 'Little fruit or vegetables'],
      ['🥤', 'Only a few drinks']
    ],
    question: 'Which pair of changes would be most helpful for Auntie Mei?',
    answers: [
      { icon: '🍎', title: 'Fruit, vegetables and more water', note: 'Increase fibre and fluid together', correct: true },
      { icon: '🧀', title: 'Cheese and crackers', note: 'A convenient snack' },
      { icon: '💊', title: 'Take supplements immediately', note: 'Without reviewing her meals first' }
    ],
    explanation: 'Fibre-rich foods and sufficient fluids work together to support bowel movement.',
    learning: '<strong>Detective note:</strong> Increase fibre gradually and drink enough fluid. Adding fibre without sufficient water may make constipation worse. Persistent or severe symptoms need professional advice.'
  },
  {
    tag: 'Case file 03 · Hydration',
    title: 'The Forgotten Water Case',
    avatar: '👨🏾‍🦳',
    speech: '“I seldom feel thirsty, so sometimes I realise at dinner that I have barely drunk anything all day.”',
    clues: [
      ['🤷🏾‍♂️', 'Rarely feels thirsty'],
      ['🌤️', 'Warm Singapore day'],
      ['🚰', 'Water bottle stays full']
    ],
    question: 'What is the most practical hydration habit for Uncle Raj?',
    answers: [
      { icon: '💧', title: 'Drink at meals and between meals', note: 'Use regular moments as reminders', correct: true },
      { icon: '⏳', title: 'Wait until he feels very thirsty', note: 'Use thirst as the only signal' },
      { icon: '☕', title: 'Have one large drink at night', note: 'Make up the full day at once' }
    ],
    explanation: 'Regular drinking habits are more reliable than waiting to feel thirsty, especially for older adults.',
    learning: '<strong>Detective note:</strong> HealthHub suggests regular fluids at mealtimes and between meals. People with fluid restrictions should follow their doctor’s instructions instead.'
  },
  {
    tag: 'Case file 04 · Sodium',
    title: 'The Salty Soup Clue',
    avatar: '👴🏼',
    speech: '“When I eat noodles, I finish every drop of soup and add extra sauce because it tastes better.”',
    clues: [
      ['🍜', 'Finishes all the soup'],
      ['🥄', 'Adds extra sauce'],
      ['🧂', 'Often chooses salty food']
    ],
    question: 'Which change can lower sodium without replacing the entire meal?',
    answers: [
      { icon: '🥣', title: 'Leave some soup and use less sauce', note: 'Keep the noodles but reduce salty extras', correct: true },
      { icon: '🍜', title: 'Order a bigger bowl', note: 'More noodles and more soup' },
      { icon: '🧂', title: 'Add salt instead of sauce', note: 'Change the source, not the sodium' }
    ],
    explanation: 'Soup, gravy and sauces can contribute substantial sodium. Using less is a realistic first step.',
    learning: '<strong>Detective note:</strong> Too much sodium raises the risk of high blood pressure. Choose less soup, gravy and sauce, and look for lower-sodium options where possible.'
  },
  {
    tag: 'Case file 05 · Drinks',
    title: 'The “Healthy Drink” Investigation',
    avatar: '🧕🏽',
    speech: '“This bottled fruit drink has fruit pictures on it, so I thought it must be the healthiest choice.”',
    clues: [
      ['🧃', 'Fruit pictures on the label'],
      ['🔴', 'Nutri-Grade C'],
      ['🍬', 'Contains added sugar']
    ],
    question: 'What would be a better everyday drink choice for Madam Siti?',
    answers: [
      { icon: '💧', title: 'Water or a Nutri-Grade A/B drink', note: 'Choose these more often', correct: true },
      { icon: '🧃', title: 'Any drink with fruit pictures', note: 'Judge only by the front image' },
      { icon: '🥤', title: 'A larger Nutri-Grade C drink', note: 'More of the same drink' }
    ],
    explanation: 'Pictures and marketing do not show the full nutrition content. Nutri-Grade helps compare sugar and saturated fat in drinks.',
    learning: '<strong>Detective note:</strong> Choose water most often. Nutri-Grade A and B drinks are better regular options; limit C and D drinks.'
  }
];

const screens = {
  welcome: document.querySelector('#welcomeScreen'),
  game: document.querySelector('#gameScreen'),
  result: document.querySelector('#resultScreen'),
  finish: document.querySelector('#finishScreen')
};

let currentCase = 0;
let score = 0;

function showScreen(name) {
  Object.entries(screens).forEach(([key, screen]) => { screen.hidden = key !== name; });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderCase() {
  const item = cases[currentCase];
  document.querySelector('#caseCounter').textContent = `Case ${currentCase + 1} of ${cases.length}`;
  document.querySelector('#scoreCounter').textContent = `${score} ${score === 1 ? 'badge' : 'badges'}`;
  document.querySelector('#progressBar').style.width = `${((currentCase + 1) / cases.length) * 100}%`;
  document.querySelector('#caseTag').textContent = item.tag;
  document.querySelector('#caseTitle').textContent = item.title;
  document.querySelector('#avatar').textContent = item.avatar;
  document.querySelector('#speechBubble').textContent = item.speech;
  document.querySelector('#questionText').textContent = item.question;

  document.querySelector('#clueList').innerHTML = item.clues.map(([icon, text]) => `
    <div class="clue"><span class="clue-icon">${icon}</span><span class="clue-text">${text}</span></div>
  `).join('');

  document.querySelector('#answerList').innerHTML = item.answers.map((answer, index) => `
    <button class="answer-button" data-index="${index}">
      <span class="food-icon" aria-hidden="true">${answer.icon}</span>
      <span class="answer-text"><strong>${answer.title}</strong><small>${answer.note}</small></span>
      <span class="answer-arrow" aria-hidden="true">›</span>
    </button>
  `).join('');

  document.querySelectorAll('.answer-button').forEach(button => {
    button.addEventListener('click', () => answerCase(Number(button.dataset.index)));
  });
  showScreen('game');
}

function answerCase(index) {
  const item = cases[currentCase];
  const correct = item.answers[index].correct === true;
  if (correct) score += 1;
  document.querySelector('#resultIcon').textContent = correct ? '🏅' : '💡';
  document.querySelector('#resultLabel').textContent = correct ? 'Case solved!' : 'New clue discovered';
  document.querySelector('#resultTitle').textContent = correct ? 'Sharp detective work!' : 'Good investigation!';
  document.querySelector('#resultExplanation').textContent = correct
    ? item.explanation
    : `The strongest answer was “${item.answers.find(answer => answer.correct).title}”. ${item.explanation}`;
  document.querySelector('#learningCard').innerHTML = item.learning;
  document.querySelector('#nextButton').innerHTML = currentCase === cases.length - 1 ? 'See my results <span>→</span>' : 'Next case <span>→</span>';
  showScreen('result');
}

function finishGame() {
  document.querySelector('#finalScore').textContent = `${score} out of ${cases.length} detective badges earned`;
  const message = score === 5
    ? 'Outstanding! You spotted every practical nutrition clue.'
    : score >= 3
      ? 'Great work! You built a strong set of everyday nutrition skills.'
      : 'Good start! Replay the cases and use the detective notes to strengthen your skills.';
  document.querySelector('#finalMessage').textContent = message;
  showScreen('finish');
}

function startGame() {
  currentCase = 0;
  score = 0;
  renderCase();
}

document.querySelector('#startButton').addEventListener('click', startGame);
document.querySelector('#replayButton').addEventListener('click', startGame);
document.querySelector('#homeButton').addEventListener('click', () => showScreen('welcome'));
document.querySelector('#nextButton').addEventListener('click', () => {
  if (currentCase === cases.length - 1) finishGame();
  else { currentCase += 1; renderCase(); }
});
