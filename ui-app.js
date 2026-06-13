import { getPerfumeRecommendations } from "./perfumeService.js";

const searchButton = document.getElementById("searchBtn");
const budgetInput = document.getElementById("budgetInput");

const seasonCheckboxes = document.querySelectorAll('input[name="season"]');
const vibeCheckboxes = document.querySelectorAll('input[name="vibe"]');

const predictionsList = document.getElementById("predictionsList");

async function init() {
  const response = await fetch("perfumes.json");
  const perfumes = await response.json();

  searchButton.addEventListener("click", () => {
    let budget = budgetInput.value;
    budget = Number(budget);

    let seasonsSelected = Array.from(seasonCheckboxes);
    let vibesSelected = Array.from(vibeCheckboxes);

    seasonsSelected = seasonsSelected
      .filter((el) => el.checked)
      .map((el) => el.value);
    vibesSelected = vibesSelected
      .filter((el) => el.checked)
      .map((el) => el.value);

    const recommendations = getPerfumeRecommendations(
      perfumes,
      seasonsSelected,
      vibesSelected,
      budget,
    );

    predictionsList.innerHTML = "";

    if (recommendations.length === 0) {
      predictionsList.innerHTML = `
    <div class="no-results">
      <span>😔</span>
      <p>Sorry, we don't have any recommendations that match your criteria...</p>
    </div>
  `;
    } else {
      for (let perfume of recommendations) {
        predictionsList.innerHTML += `
  <li>
    <span class="perfume-info">
      <strong class="perfume-brand">${perfume.brand}</strong> - ${perfume.name}
    </span>
    <span class="perfume-tag">${perfume.price}€</span>
  </li>
`;
      }
    }
  });
}

init();
