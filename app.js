const perfumes = [
  {
    name: "Stronger With You",
    brand: "Emporio Armani",
    price: 120,
    season: ["winter"],
    vibe: ["sweet"],
    occasion: "date night",
  },
  {
    name: "Erba Pura",
    brand: "Xerjoff",
    price: 299,
    season: ["spring", "summer"],
    vibe: ["tropical", "fruity"],
    occasion: "daily",
  },
  {
    name: "Naxos",
    brand: "Xerjoff",
    price: 245,
    season: ["fall", "winter"],
    vibe: ["honey", "tobacco", "warm"],
    occasion: "evening",
  },
  {
    name: "Layton",
    brand: "Parfums de Marly",
    price: 260,
    season: ["fall", "winter"],
    vibe: ["apple", "spicy", "luxury"],
    occasion: "daily",
  },
  {
    name: "Baccarat Rouge 540",
    brand: "Maison Francis Kurkdjian",
    price: 325,
    season: ["spring", "summer", "fall", "winter"],
    vibe: ["sweet", "amber", "airy"],
    occasion: "special",
  },
  {
    name: "Oud for Greatness",
    brand: "Initio",
    price: 330,
    season: ["fall", "winter"],
    vibe: ["oud", "spicy", "powerful"],
    occasion: "evening",
  },
  {
    name: "Ani",
    brand: "Nishane",
    price: 230,
    season: ["fall", "winter"],
    vibe: ["vanilla", "spicy", "warm"],
    occasion: "daily",
  },
  {
    name: "Hacivat",
    brand: "Nishane",
    price: 240,
    season: ["spring", "summer"],
    vibe: ["pineapple", "fresh", "woody"],
    occasion: "daily",
  },
  {
    name: "Reflection Man",
    brand: "Amouage",
    price: 295,
    season: ["spring", "summer"],
    vibe: ["floral", "clean", "elegant"],
    occasion: "office",
  },
  {
    name: "Torino21",
    brand: "Xerjoff",
    price: 225,
    season: ["spring", "summer"],
    vibe: ["minty", "citrus", "fresh"],
    occasion: "daily",
  },
  {
    name: "Angels’ Share",
    brand: "Kilian",
    price: 250,
    season: ["fall", "winter"],
    vibe: ["cinnamon", "boozy", "sweet"],
    occasion: "special",
  },
  {
    name: "Elysium Parfum Cologne",
    brand: "Roja Parfums",
    price: 295,
    season: ["spring", "summer"],
    vibe: ["citrus", "fresh", "luxury"],
    occasion: "daily",
  },
];

function getPefumeRecommendations(inventory, chosenSeason, chosenVibe, maxPrice){
  return inventory.filter(perfume => {
    const matchesSeason = perfume.season.includes(chosenSeason.toLowerCase());
    const matchesVibe = perfume.vibe.includes(chosenVibe.toLowerCase());
    const matchesPrice = perfume.price <= maxPrice;

    return matchesSeason && matchesVibe && matchesPrice;
  })
}



const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question('What season do you plan to use the perfume for? ', (chosenSeason) =>{
  rl.question('What vibe do you want the perfume to give off? ', (chosenVibe) => {
    rl.question('What is your maximum budget? ', (maxPrice) => {

      maxPrice = Number(maxPrice);

      const recommendations = getPefumeRecommendations(perfumes, chosenSeason, chosenVibe, maxPrice);

      console.log("These are our recommendations:");
      if(recommendations.length > 0){
        for(let i = 0; i < recommendations.length; i++){
          console.log(`${i + 1} ${recommendations[i].brand} - ${recommendations[i].name} - ${recommendations[i].price}€`);
        }
      }else{
        console.log('We are sorry. We don\'t have any recommendations...');
      }

      rl.close();
    })
  });
});


