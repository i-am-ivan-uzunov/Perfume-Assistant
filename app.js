const fs = require("fs");
const readline = require("readline");

function getPefumeRecommendations(
  inventory,
  chosenSeasons,
  chosenVibes,
  maxPrice,
) {
  return inventory.filter((perfume) => {
    const matchesSeason = chosenSeasons.some((season) =>
      perfume.season.includes(season),
    );
    const matchesVibe = chosenVibes.some((vibe) => perfume.vibe.includes(vibe));
    const matchesPrice = perfume.price <= maxPrice;

    return matchesSeason && matchesVibe && matchesPrice;
  });
}

fs.readFile("perfumes.json", "utf8", (err, data) => {
  if (err) {
    console.log("Error reading the perfumes.json file:", err);
    return;
  }

  const perfumes = JSON.parse(data);

  const { stdin: input, stdout: output } = process;

  const rl = readline.createInterface({
    input,
    output,
  });

  rl.question(
    "What season do you plan to use the perfume for? ",
    (seasonInput) => {
      rl.question(
        "What vibe do you want the perfume to give off? ",
        (vibeInput) => {
          rl.question("What is your maximum budget? ", (maxPrice) => {
            const seasonsArray = seasonInput
              .toLowerCase()
              .split(",")
              .map((s) => s.trim());
            const vibesArray = vibeInput
              .toLowerCase()
              .split(",")
              .map((v) => v.trim());
            const budget = Number(maxPrice);
            const budget = Number(maxPrice);

            const recommendations = getPefumeRecommendations(
              perfumes,
              seasonsArray,
              vibesArray,
              budget,
            );

            console.log("These are our recommendations:");
            if (recommendations.length > 0) {
              for (let i = 0; i < recommendations.length; i++) {
                console.log(
                  `${i + 1} ${recommendations[i].brand} - ${recommendations[i].name} - ${recommendations[i].price}€`,
                );
              }
            } else {
              console.log("We are sorry. We don't have any recommendations...");
            }

            rl.close();
          });
        },
      );
    },
  );
});
