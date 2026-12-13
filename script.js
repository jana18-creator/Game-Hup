
// SEARCH
const search = document.getElementById("search");
const games = document.querySelectorAll(".game-item");

search.addEventListener("input", function() {
    const value = search.value.toLowerCase();

    games.forEach(game => {
        const name = game.dataset.name;
        game.hidden = !name.includes(value);
    });
});

// FILTERS
const filterButtons = document.querySelectorAll(".filter");
let currentFilter = "all";

filterButtons.forEach(button => {
    button.addEventListener("click", function() {
        currentFilter = this.dataset.filter;

        filterButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");

        games.forEach(game => {
            const categories = game.dataset.category.split(" ");
            const isFavorite = game.querySelector(".favorite").classList.contains("active");

            if (currentFilter === "all") {
                game.hidden = false;
            } else if (currentFilter === "favorites") {
                game.hidden = !isFavorite;
            } else {
                game.hidden = !categories.includes(currentFilter);
            }
        });

        search.value = "";
    });
});

// FAVORITES
document.querySelectorAll(".favorite").forEach(button => {
    button.addEventListener("click", function() {
        this.classList.toggle("active");
        this.textContent = this.classList.contains("active")
            ? "♥ Favorite"
            : "♡ Favorite";
    });
});

// STAR CATCHER
let score = 0;

function startStars() {
    score = 0;
    const scoreText = document.getElementById("starScore");
    const area = document.getElementById("starArea");

    scoreText.textContent = "Score: 0";
    area.textContent = "⭐";

    let gameTime = 15;

    const timer = setInterval(() => {
        score++;
        scoreText.textContent = "Score: " + score;

        area.textContent = ["⭐", "🌟", "✨"][Math.floor(Math.random() * 3)];

        gameTime--;

        if (gameTime <= 0) {
            clearInterval(timer);
            area.textContent = "Game Over!";
        }
    }, 1000);
}

// MEMORY QUEST
function startMemory() {
    const area = document.getElementById("memoryArea");
    area.innerHTML = "";

    const symbols = ["★", "♥", "♦", "●", "★", "♥", "♦", "●"];
    symbols.sort(() => Math.random() - 0.5);

    let firstCard = null;
    let locked = false;

    symbols.forEach(symbol => {
        const card = document.createElement("button");
        card.className = "memory-card";
        card.textContent = "?";
        card.dataset.value = symbol;

        card.addEventListener("click", function() {
            if (locked || card.textContent !== "?") return;

            card.textContent = symbol;

            if (!firstCard) {
                firstCard = card;
            } else {
                locked = true;

                if (firstCard.dataset.value === card.dataset.value) {
                    firstCard = null;
                    locked = false;
                } else {
                    setTimeout(() => {
                        firstCard.textContent = "?";
                        card.textContent = "?";
                        firstCard = null;
                        locked = false;
                    }, 700);
                }
            }
        });

        area.appendChild(card);
    });
}

// NEON RUNNER
function startRunner() {
    const message = document.getElementById("runnerMessage");

    let score = 0;
    message.textContent = "Jump! Your score: 0";

    const timer = setInterval(() => {
        score++;
        message.textContent = "⚡ Your score: " + score;

        if (score >= 15) {
            clearInterval(timer);
            message.textContent = "Great job! You completed the challenge!";
        }
    }, 500);
}
