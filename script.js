const game = document.getElementById("game");
const restartBtn = document.getElementById("restart");

let cards = [];
let firstCard = null;
let lock = false;

// Emojis para formar 5 pares
const symbols = ["🍎", "🚗", "🐶", "⭐", "🎵"];

// Duplica e embaralha os emojis
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function createCards() {
  game.innerHTML = "";
  cards = [];

  const duplicated = shuffle([...symbols, ...symbols]);

  duplicated.forEach(symbol => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.symbol = symbol;
    card.textContent = "?";

    card.addEventListener("click", () => revealCard(card));

    game.appendChild(card);
    cards.push(card);
  });
}

function revealCard(card) {
  if (lock) return;
  if (card.classList.contains("revealed")) return;

  card.classList.add("revealed");
  card.textContent = card.dataset.symbol;

  if (!firstCard) {
    firstCard = card;
  } else {
    checkPair(card);
  }
}

function checkPair(secondCard) {
  lock = true;

  if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
  } else {
    setTimeout(() => {
      firstCard.classList.remove("revealed");
      secondCard.classList.remove("revealed");
      firstCard.textContent = "?";
      secondCard.textContent = "?";
    }, 800);
  }

  setTimeout(() => {
    firstCard = null;
    lock = false;

    if (document.querySelectorAll(".matched").length === cards.length) {
      setTimeout(() => alert("🎉 Parabéns! Você venceu!"), 200);
    }
  }, 850);
}

restartBtn.addEventListener("click", createCards);

createCards();
