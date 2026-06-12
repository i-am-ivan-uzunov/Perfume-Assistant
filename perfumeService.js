function getPerfumeRecommendations(
  inventory,
  chosenSeasons,
  chosenVibes,
  maxPrice,
) {
  return inventory
    .filter((perfume) => {
      const matchesSeason =
        chosenSeasons.length === 0 ||
        chosenSeasons.some((season) => perfume.season.includes(season));
      const matchesVibe =
        chosenVibes.length === 0 ||
        chosenVibes.some((vibe) => perfume.vibe.includes(vibe));
      const matchesPrice = !maxPrice || perfume.price <= maxPrice;

      return matchesSeason && matchesVibe && matchesPrice;
    })
    .sort((a, b) => a.price - b.price);
}

export { getPerfumeRecommendations };
