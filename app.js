const packages = [
  {
    id: "nola-jazz-hop",
    title: "NOLA Jazz Hop",
    destination: "New Orleans, LA",
    image:
      "https://images.unsplash.com/photo-1524499982521-1ffd58dd89ea?auto=format&fit=crop&w=1200&q=80",
    price: { flight: 260, hotel: 390, car: 110 },
    tags: ["nightlife", "foodie", "music", "couple"],
    travelHours: 3,
    teaser: "Live brass, beignets, and late-night energy.",
    curated: true,
    details: {
      pitch:
        "New Orleans is a sensory overload in the best way: live jazz on corners, unforgettable food, and a street scene that feels like a celebration every night.",
      flight: "Nonstop options average 2h 35m with strong late-afternoon departure slots.",
      hotel:
        "Boutique French Quarter stays near live music corridors and breakfast cafes.",
      car: "Compact rental is best for day loops outside downtown while rideshare handles evenings.",
      sports: ["Saints game-day culture", "Pelicans arena nights", "College bowl season buzz"],
      unhingedReview: "New Orleans smells like a history museum that decided to open a bar and never looked back. The food is genuinely transcendent, the jazz will rewire your nervous system, and the humidity will make your clothes feel personally betrayed. You will overeat, overspend, and sincerely consider moving here at 2am. This is not a warning, it is the product description."
    }
  },
  {
    id: "savannah-soft-romance",
    title: "Savannah Soft Romance",
    destination: "Savannah, GA",
    image:
      "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&w=1200&q=80",
    price: { flight: 190, hotel: 320, car: 90 },
    tags: ["romantic", "chill", "history", "couple"],
    travelHours: 2,
    teaser: "Cobblestone strolls and cozy candlelit dinners.",
    curated: true,
    details: {
      pitch:
        "Savannah sells timeless charm with mossy squares, candlelit patios, and a pace that makes every hour feel cinematic.",
      flight: "Short direct hops at under 2h keep this perfect for a long weekend.",
      hotel: "Historic inns and modern boutique hotels clustered around walkable nightlife pockets.",
      car: "Optional for downtown, useful for quick Tybee Beach day trips.",
      sports: ["Savannah Bananas spectacle baseball", "Regional PGA resort golf", "SEC game weekends nearby"],
      unhingedReview: "Savannah is the most aesthetically competent city in America that also happens to be slightly haunted. Every square is aggressively picturesque, every restaurant is doing too much with butter, and the moss-draped trees look like they were installed by a production designer with a dramatic streak. It is romantic in a way that feels legally unfair to every other city on this list."
    }
  },
  {
    id: "miami-color-rush",
    title: "Miami Color Rush",
    destination: "Miami, FL",
    image:
      "https://images.unsplash.com/photo-1535498730771-e735b998cd64?auto=format&fit=crop&w=1200&q=80",
    price: { flight: 230, hotel: 420, car: 120 },
    tags: ["beach", "nightlife", "friends", "adventure"],
    travelHours: 3,
    teaser: "Art Deco mornings and neon-soaked nights.",
    curated: true,
    details: {
      pitch:
        "Miami is high-energy sunshine with iconic beaches, rooftop scenes, and nonstop culture across neighborhoods.",
      flight: "Frequent direct service with multiple daily departure windows.",
      hotel: "South Beach and Brickell options blend resort amenities with instant nightlife access.",
      car: "Convertible-friendly roads for coastal drives and Wynwood hopping.",
      sports: ["Heat home games", "Marlins ballpark nights", "Dolphins Sunday atmosphere"],
      unhingedReview: "Miami is what happens when a beach, a nightclub, and an art gallery have a territorial dispute and nobody wins. The food is incredible, the weather is aggressively perfect, and everyone looks like they have a personal trainer and a skincare routine with a waiting list. You will feel slightly underdressed at all times and somehow that will feel correct."
    }
  },
  {
    id: "aspen-mini-reset",
    title: "Aspen Mini Reset",
    destination: "Aspen, CO",
    image:
      "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1200&q=80",
    price: { flight: 350, hotel: 560, car: 140 },
    tags: ["chill", "adventure", "nature", "solo"],
    travelHours: 5,
    teaser: "Mountain air, hot cocoa, and high-altitude views.",
    curated: true,
    details: {
      pitch:
        "Aspen is a premium reset with postcard mountain scenery, upscale dining, and year-round alpine activities.",
      flight: "One-stop routes dominate with scenic final-leg approaches.",
      hotel: "Lodge-style hotels with spa options and easy slope or trail shuttle access.",
      car: "Mid-size SUV rentals recommended for mountain roads.",
      sports: ["World-class ski culture", "X Games heritage", "Mountain bike event weekends"],
      unhingedReview: "Aspen is gorgeous the way a hotel minibar is convenient — technically amazing and quietly ruinous. The mountains are objectively stunning, the air is the best air you will ever breathe, and the restaurant menus are written with the confidence of someone who has never once worried about a car payment. You will feel rested and financially humbled in equal measure."
    }
  },
  {
    id: "sd-sun-bike",
    title: "San Diego Sun + Bike",
    destination: "San Diego, CA",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    price: { flight: 280, hotel: 380, car: 75 },
    tags: ["beach", "chill", "family", "foodie"],
    travelHours: 4,
    teaser: "Boardwalk cruises and fish taco runs.",
    curated: true,
    details: {
      pitch:
        "San Diego blends easy beach living with polished city options, making it ideal for both chill travelers and active groups.",
      flight: "Consistent direct options with strong morning departures.",
      hotel: "Waterfront and Gaslamp hotels with wide price ranges for every style.",
      car: "Economy rental works well for coast highway and beach-hopping routes.",
      sports: ["Padres ballpark vibe", "College football bowl events", "Surf competition weekends"],
      unhingedReview: "San Diego is the city equivalent of that one friend who is effortlessly good at everything and never brags about it. Perfect weather, outstanding tacos, and enough outdoor options to quietly embarrass your fitness goals without even trying. The fact that it costs less than LA while being this good is almost suspicious and probably not sustainable."
    }
  },
  {
    id: "chicago-skyline-weekend",
    title: "Chicago Skyline Weekend",
    destination: "Chicago, IL",
    image:
      "https://images.unsplash.com/photo-1494522358652-f30e61a60313?auto=format&fit=crop&w=1200&q=80",
    price: { flight: 170, hotel: 340, car: 70 },
    tags: ["foodie", "city", "nightlife", "friends"],
    travelHours: 2,
    teaser: "Deep dish debates and rooftop lake views.",
    curated: true,
    details: {
      pitch:
        "Chicago is a heavyweight city break with architecture, food legends, and nightlife spread across distinct neighborhoods.",
      flight: "Excellent nonstop inventory across budget and full-service carriers.",
      hotel: "Loop and River North stays put you minutes from attractions and dining.",
      car: "Skip downtown parking and use transit; rent only for suburban day plans.",
      sports: ["Bulls and Blackhawks downtown nights", "Wrigley Field traditions", "Bears game-week buzz"],
      unhingedReview: "Chicago does not care about your opinion of Chicago, and that confidence is fully earned. The architecture is world-class, the deep dish debate will consume an entire evening, and the lakefront is the kind of urban amenity that makes other cities look like they stopped trying. Come hungry, dress for spite, and do not ask a local which pizza place is correct unless you have time."
    }
  },
  {
    id: "sedona-red-rock",
    title: "Sedona Red Rock Escape",
    destination: "Sedona, AZ",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    price: { flight: 240, hotel: 350, car: 100 },
    tags: ["adventure", "chill", "nature", "solo"],
    travelHours: 4,
    teaser: "Sunrise hikes and surreal canyon colors.",
    curated: true,
    details: {
      pitch:
        "Sedona is visual therapy with red rock landscapes, trail-rich mornings, and spa-forward afternoons.",
      flight: "Fly into Phoenix, then a scenic two-hour drive to Sedona.",
      hotel: "Desert-view resorts and wellness retreats with sunrise-facing terraces.",
      car: "SUV rental ideal for trailhead access and canyon loop drives.",
      sports: ["Cactus League spring baseball nearby", "Trail running event weekends", "Mountain biking scene"],
      unhingedReview: "Sedona is what happens when geology decides to show off and the wellness industry shows up to monetize the moment. The red rocks are so photogenic they border on theatrical, the vortex energy is either real or a very committed collective hallucination, and every spa is operating on the theory that proximity to a canyon justifies a premium. It works. Annoyingly, it absolutely works."
    }
  },
  {
    id: "nashville-boot-bop",
    title: "Nashville Boot + Bop",
    destination: "Nashville, TN",
    image:
      "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=1200&q=80",
    price: { flight: 200, hotel: 300, car: 95 },
    tags: ["music", "nightlife", "foodie", "friends"],
    travelHours: 2,
    teaser: "Honky-tonk energy and hot chicken feasts.",
    curated: true,
    details: {
      pitch:
        "Nashville delivers high-energy live music, strong food culture, and quick-access neighborhoods full of personality.",
      flight: "Frequent direct flights and fast airport-to-downtown transfers.",
      hotel: "Broadway-adjacent hotels for nightlife access and boutique options in The Gulch.",
      car: "Compact rental works for mural hunts and nearby distillery routes.",
      sports: ["Predators game nights", "Titans weekends", "Nashville SC matchday atmosphere"],
      unhingedReview: "Nashville has fully committed to a bit and the bit is working. Broadway is essentially a live music buffet with neon lighting and zero apologies, the hot chicken will test your personal limits in a deeply satisfying way, and the bachelorette-to-local ratio on certain blocks is a genuine spectacle worth seeing once. It is loud, it is chaotic, and it somehow keeps being a great time."
    }
  },
  {
    id: "portland-rainbow-bytes",
    title: "Portland Rainbow Bytes",
    destination: "Portland, OR",
    image:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80",
    price: { flight: 180, hotel: 280, car: 90 },
    tags: ["foodie", "chill", "solo", "city"],
    travelHours: 3,
    teaser: "Coffee quests and indie weekend wandering.",
    curated: false,
    details: {
      pitch:
        "Portland has creative energy, standout food, and a walkable layout that makes spontaneous exploring easy.",
      flight: "Direct and one-stop combinations with strong fare competition.",
      hotel: "Downtown and Pearl District stays near food halls and nightlife clusters.",
      car: "Useful for waterfall loops and coast day-trips.",
      sports: ["Trail Blazers nights", "Timbers and Thorns supporter culture", "College football weekends"],
      unhingedReview: "Portland is very sincere about things, which is either charming or exhausting depending on your current mood, and it is also genuinely excellent at coffee and food. The indie culture runs deep, there are more bookstores per capita than is strictly necessary, and the city has a walkable weirdness that feels deliberate and earned rather than performed. This is a compliment. Mostly."
    }
  },
  {
    id: "seattle-skyline-splash",
    title: "Seattle Skyline Splash",
    destination: "Seattle, WA",
    image:
      "https://images.unsplash.com/photo-1502175353174-a7a70e73b362?auto=format&fit=crop&w=1200&q=80",
    price: { flight: 320, hotel: 420, car: 110 },
    tags: ["city", "foodie", "chill", "adventure"],
    travelHours: 5,
    teaser: "Coffee trails, waterfronts, and iconic skyline moments.",
    curated: true,
    details: {
      pitch:
        "Seattle is a premium city-nature mashup where great food, waterfront views, and mountain access coexist.",
      flight: "Many direct routes, especially strong for morning arrivals.",
      hotel: "Belltown and Pike Place stays put you within quick walk distance of core attractions.",
      car: "Optional in-city, valuable for national park or island day trips.",
      sports: ["Seahawks home crowd noise", "Mariners summer games", "Kraken arena experience"],
      unhingedReview: "Seattle is a city that woke up surrounded by mountains and water and just started building excellent coffee shops and pretending this was normal. The food is outstanding, the scenery is genuinely unfair, and the rain is more of a vibe than a problem once you stop fighting it. Every view looks like a desktop wallpaper and the Pike Place fish-throwing is somehow still happening and somehow still entertaining."
    }
  },
  {
    id: "denver-peaks-pints",
    title: "Denver Peaks + Pints",
    destination: "Denver, CO",
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1200&q=80",
    price: { flight: 260, hotel: 340, car: 95 },
    tags: ["adventure", "city", "friends", "foodie"],
    travelHours: 4,
    teaser: "Craft beer crawl meets mountain day-trip potential.",
    curated: true,
    details: {
      pitch:
        "Denver gives you city comfort with mountain access, making it perfect for balanced weekend itineraries.",
      flight: "Strong nonstop coverage across most major US hubs.",
      hotel: "RiNo and LoDo options near nightlife, food, and quick transit links.",
      car: "Great value for foothill drives and day hikes beyond metro limits.",
      sports: ["Nuggets and Avalanche downtown action", "Broncos home weekends", "Rockies summer nights"],
      unhingedReview: "Denver is what happens when outdoorsy people and craft breweries find each other and decide to build a whole city around the relationship. The mountain access is real, fast, and slightly show-offy, the food scene keeps quietly outperforming its reputation, and the altitude will humble you on your first jog before you even reach the corner. This is part of the experience and nonnegotiable."
    }
  },
  {
    id: "vegas-lights-loop",
    title: "Vegas Lights Loop",
    destination: "Las Vegas, NV",
    image:
      "https://images.unsplash.com/photo-1508766206392-8bd5cf550d1f?auto=format&fit=crop&w=1200&q=80",
    price: { flight: 250, hotel: 360, car: 105 },
    tags: ["nightlife", "friends", "adventure", "city"],
    travelHours: 4,
    teaser: "High-energy nights with desert side quests by day.",
    curated: true,
    details: {
      pitch:
        "Vegas offers spectacle, food, and entertainment density that is hard to match for short trips.",
      flight: "Large volume direct inventory keeps pricing competitive.",
      hotel: "Resort-focused stays with built-in dining and nightlife ecosystems.",
      car: "Optional on-strip, useful for Hoover Dam or Valley of Fire detours.",
      sports: ["Golden Knights atmosphere", "Raiders game weekends", "Formula 1 race buzz"],
      unhingedReview: "Las Vegas is the only place on Earth where losing money feels like a scheduled activity and the buffet is considered a cultural experience. The shows are actually impressive, the hotel engineering borders on deranged in the best possible way, and absolutely nothing is subtle or apologetic about any of it. The commitment to the bit is total and you will respect it even when it is robbing you."
    }
  },
  {
    id: "charleston-golden-hour",
    title: "Charleston Golden Hour",
    destination: "Charleston, SC",
    image:
      "https://images.unsplash.com/photo-1505765050516-f72dcac9c60d?auto=format&fit=crop&w=1200&q=80",
    price: { flight: 210, hotel: 330, car: 85 },
    tags: ["romantic", "foodie", "chill", "couple"],
    travelHours: 2,
    teaser: "Historic streets, harbor views, and unforgettable food.",
    curated: true,
    details: {
      pitch:
        "Charleston is a polished coastal escape with standout dining, pastel architecture, and easy weekend pacing.",
      flight: "Short direct flights from many East and Central US cities.",
      hotel: "Historic district hotels within walking distance of dining and waterfront spots.",
      car: "Handy for beach stops and plantation trail loops.",
      sports: ["College football game-day scenes", "Charleston Open tennis season", "Minor league baseball nights"],
      unhingedReview: "Charleston is so architecturally beautiful and gastronomically gifted that it starts to feel slightly unreasonable. The low-country food will restructure your priorities, the pastel row houses look like a screensaver someone turned into a city, and the pace is deliberately slow in a way that still somehow costs the same as being stressed somewhere larger. The shrimp and grits alone justify the flight."
    }
  },
  {
    id: "phoenix-sun-drift",
    title: "Phoenix Sun Drift",
    destination: "Phoenix, AZ",
    image:
      "https://images.unsplash.com/photo-1482192505345-5655af888cc4?auto=format&fit=crop&w=1200&q=80",
    price: { flight: 290, hotel: 360, car: 100 },
    tags: ["sunny", "adventure", "chill", "family"],
    travelHours: 4,
    teaser: "Pool weather, desert hikes, and bold sunset skies.",
    curated: true,
    details: {
      pitch:
        "Phoenix is a sunshine guarantee with resort comfort and fast access to striking desert terrain.",
      flight: "Wide nonstop availability and frequent schedules.",
      hotel: "Resort inventory is deep with strong value outside peak holiday windows.",
      car: "Recommended for flexible access to parks, golf, and surrounding desert towns.",
      sports: ["Suns and Mercury nights", "Cardinals weekends", "Cactus League spring training"],
      unhingedReview: "Phoenix is a sunshine machine that decided climate was optional and built an entire resort economy around that theory. The desert landscape is genuinely dramatic, the pool situation is unmatched in the continental US, and the dry heat is technically more survivable than advertised most of the year. June through August remains a personal and spiritual choice that the forecast will not warn you about adequately."
    }
  },
  {
    id: "boston-harbor-sprint",
    title: "Boston Harbor Sprint",
    destination: "Boston, MA",
    image:
      "https://images.unsplash.com/photo-1476611338391-6f395a0ebc7b?auto=format&fit=crop&w=1200&q=80",
    price: { flight: 280, hotel: 440, car: 90 },
    tags: ["history", "foodie", "city", "couple"],
    travelHours: 3,
    teaser: "Harbor walks, old-town charm, and iconic sports culture.",
    curated: true,
    details: {
      pitch:
        "Boston packs deep history, polished neighborhoods, and one of the strongest sports identities in the country.",
      flight: "Dense route options with reliable direct service from major airports.",
      hotel: "Back Bay and Seaport hotels balance walkability and modern comfort.",
      car: "Not required downtown, but useful for Cape or coastal day trips.",
      sports: ["Red Sox at Fenway", "Celtics and Bruins downtown nights", "Patriots game weekends"],
      unhingedReview: "Boston is a city with the energy of someone who has won a lot and absolutely wants you to know about it. The history is real, walkable, and delivered with an accent that does not ask permission. The seafood is legitimately excellent, the sports culture treats a regular Tuesday as emotionally significant, and Fenway Park is one of the few venues that lives up to its own mythology. Come ready to be opinionated about things."
    }
  },
  {
    id: "austin-night-bites",
    title: "Austin Night + Bites",
    destination: "Austin, TX",
    image:
      "https://images.unsplash.com/photo-1561484930-998b6a7b22e8?auto=format&fit=crop&w=1200&q=80",
    price: { flight: 240, hotel: 330, car: 95 },
    tags: ["foodie", "music", "nightlife", "friends"],
    travelHours: 3,
    teaser: "Live sets, legendary tacos, and weekend-long energy.",
    curated: true,
    details: {
      pitch:
        "Austin blends creative culture, standout food, and a music scene that keeps the city vibrant all weekend.",
      flight: "Frequent short-haul direct routes from many domestic hubs.",
      hotel: "Downtown and South Congress hotels near music venues and late-night food.",
      car: "Great for lake routes, hill country loops, and brewery hopping.",
      sports: ["Longhorn game-day atmosphere", "Austin FC supporter section", "Circuit of the Americas race events"],
      unhingedReview: "Austin is doing approximately fourteen things at once and most of them involve live music, breakfast tacos, or a debate about whether it was better five years ago. The answer is it was always this chaotic and that is the entire point. The food scene keeps outperforming expectations, the music genuinely never stops, and Sixth Street will make decisions for you that you were not prepared to authorize."
    }
  }
];

const userHistories = {
  "beach-returner": ["miami-color-rush", "sd-sun-bike", "charleston-golden-hour"],
  "city-returner": [
    "chicago-skyline-weekend",
    "nashville-boot-bop",
    "nola-jazz-hop",
    "boston-harbor-sprint"
  ],
  new: []
};

const form = document.querySelector("#preferences-form");
const recommendedContainer = document.querySelector("#recommended-cards");
const dealsContainer = document.querySelector("#deal-cards");
const dealsNote = document.querySelector("#deals-note");
const surpriseBtn = document.querySelector("#surprise-btn");
const bookingDialog = document.querySelector("#booking-dialog");
const bookingMessage = document.querySelector("#booking-message");
const closeDialog = document.querySelector("#close-dialog");

const detailsDialog = document.querySelector("#details-dialog");
const detailsImage = document.querySelector("#details-image");
const detailsEyebrow = document.querySelector("#details-eyebrow");
const detailsTitle = document.querySelector("#details-title");
const detailsPitch = document.querySelector("#details-pitch");
const detailsFlight = document.querySelector("#details-flight");
const detailsHotel = document.querySelector("#details-hotel");
const detailsCar = document.querySelector("#details-car");
const detailsSports = document.querySelector("#details-sports");
const detailsTotalProof = document.querySelector("#details-total-proof");
const detailsWhy = document.querySelector("#details-why");
const detailsBookBtn = document.querySelector("#details-book-btn");
const closeDetailsDialog = document.querySelector("#close-details-dialog");
const carouselPrev = document.querySelector("#carousel-prev");
const carouselNext = document.querySelector("#carousel-next");
const carouselCount = document.querySelector("#carousel-count");
const carouselDots = document.querySelector("#carousel-dots");

let selectedPackageId = null;
let currentPreferences = readPreferences();
let activeCarouselImages = [];
let activeCarouselIndex = 0;

function totalPrice(price) {
  return price.flight + price.hotel + price.car;
}

function seededImage(seed, width = 1200, height = 800) {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${width}/${height}`;
}

function attachImageFallback(img, seed, width = 1200, height = 800) {
  if (!(img instanceof HTMLImageElement)) return;

  img.addEventListener(
    "error",
    () => {
      const fallbackUrl = seededImage(seed, width, height);
      if (img.src !== fallbackUrl) {
        img.src = fallbackUrl;
      }
    },
    { once: true }
  );
}

function mockBookingData(trip) {
  const destinationCity = trip.destination.split(",")[0];
  const seed = trip.id.length;
  const airlineOptions = ["Delta", "United", "American Airlines", "Southwest", "JetBlue"];
  const hotelChains = ["Marriott", "Hilton", "Hyatt", "Kimpton", "Westin"];
  const carCompanies = ["Hertz", "Avis", "Enterprise", "Budget", "National"];

  const airline = airlineOptions[seed % airlineOptions.length];
  const chain = hotelChains[(seed + 1) % hotelChains.length];
  const rentalCo = carCompanies[(seed + 2) % carCompanies.length];
  const flightNumber = `${airline.slice(0, 2).toUpperCase()}${100 + seed * 7}`;
  const hotelName = `${chain} ${destinationCity} Downtown`;
  const carClass = ["Economy", "Compact", "Midsize", "SUV"][seed % 4];

  return {
    flight: {
      provider: airline,
      number: flightNumber,
      route: `BNA -> ${destinationCity}`,
      cost: trip.price.flight
    },
    hotel: {
      provider: hotelName,
      room: "Queen Room, 3 nights",
      cost: trip.price.hotel
    },
    car: {
      provider: rentalCo,
      class: `${carClass} class, 3-day rental`,
      cost: trip.price.car
    }
  };
}

function getPackageById(id) {
  return packages.find((item) => item.id === id) || null;
}

function getHistoryTagWeights(profile) {
  const priorIds = userHistories[profile] || [];
  const tags = priorIds
    .map((id) => packages.find((pack) => pack.id === id))
    .filter(Boolean)
    .flatMap((pack) => pack.tags);

  return tags.reduce((acc, tag) => {
    acc[tag] = (acc[tag] || 0) + 1;
    return acc;
  }, {});
}

function budgetFilter(cards, budget) {
  const inBudget = cards.filter((card) => totalPrice(card.price) <= budget);

  if (inBudget.length > 0) {
    return inBudget.map((card) => ({ ...card, overBudgetBy: 0 }));
  }

  return cards
    .map((card) => ({ ...card, overBudgetBy: totalPrice(card.price) - budget }))
    .sort((a, b) => a.overBudgetBy - b.overBudgetBy)
    .slice(0, 6);
}

function rankPrecreatedDeals({ budget, profile, maxTravelHours }) {
  const curated = packages.filter((pack) => pack.curated && pack.travelHours <= maxTravelHours);
  const candidates = budgetFilter(curated, budget);
  const tagWeights = getHistoryTagWeights(profile);
  const hasHistory = Object.keys(tagWeights).length > 0;

  if (!hasHistory) {
    dealsNote.textContent = "No history yet, so these are sorted by cheapest total price.";
    return candidates.sort((a, b) => totalPrice(a.price) - totalPrice(b.price)).slice(0, 6);
  }

  dealsNote.textContent = "Using your previous trips to personalize your ready-made deals.";

  return candidates
    .map((card) => {
      const historyScore = card.tags.reduce((score, tag) => score + (tagWeights[tag] || 0), 0);
      return { ...card, historyScore };
    })
    .sort((a, b) => b.historyScore - a.historyScore || totalPrice(a.price) - totalPrice(b.price))
    .slice(0, 6);
}

function recommendPackages({ vibe, tripType, budget, maxTravelHours }) {
  const candidates = budgetFilter(
    packages.filter((pack) => pack.travelHours <= maxTravelHours),
    budget
  );

  return candidates
    .map((card) => {
      let score = 0;
      if (card.tags.includes(vibe)) score += 4;
      if (card.tags.includes(tripType)) score += 3;
      if (card.tags.includes("foodie") && vibe === "chill") score += 1;

      const budgetDelta = Math.abs(totalPrice(card.price) - budget);
      score += Math.max(0, 3 - budgetDelta / 300);

      return { ...card, score };
    })
    .sort((a, b) => b.score - a.score || totalPrice(a.price) - totalPrice(b.price))
    .slice(0, 6);
}

function buildAiReviewSnippet(trip, preferences) {
  const total = totalPrice(trip.price);
  const vibeMatch = trip.tags.includes(preferences.vibe);
  const tripTypeMatch = trip.tags.includes(preferences.tripType);

  const opener = vibeMatch
    ? `AI Me verdict: ${trip.title} is annoyingly on-brand for ${preferences.vibe}.`
    : `AI Me verdict: ${trip.title} is not exactly your vibe, but it is trying very hard and mostly succeeding.`;

  const budgetLine =
    total <= preferences.budget
      ? `It lands under budget by $${preferences.budget - total}, which is suspiciously responsible.`
      : `It runs $${total - preferences.budget} over budget, so the deal is cute but not innocent.`;

  const typeLine = tripTypeMatch
    ? `It actually fits ${preferences.tripType} travel instead of just saying it does.`
    : `It is less tailored to ${preferences.tripType} travel, but still has enough personality to cause a group chat debate.`;

  return `${opener} ${budgetLine} ${typeLine}`;
}

function buildAiDetailReview(trip, preferences, laneLabel) {
  const total = totalPrice(trip.price);
  const budgetGap = total - preferences.budget;
  const laneRemark = laneLabel === "Ready-Made Deals"
    ? "The ready-made deal engine picked this like it had a grudge and a spreadsheet."
    : "The recommendation engine did a respectable job, which feels almost suspicious.";
  const sportsMention = trip.details.sports[0] || "local sports scene";

  return [
    `${trip.destination} is ${trip.tags.join(", ")} with a lot of confidence and not much shame.`,
    budgetGap <= 0
      ? `It is $${Math.abs(budgetGap)} under budget, so the trip is behaving better than most of us.`
      : `It is $${budgetGap} over budget, but the total is still coherent and the chaos is contained.`,
    `The ${sportsMention} angle gives it real local identity instead of generic vacation wallpaper.`,
    laneRemark
  ].join(" ");
}

function buildAiWhyMatches(trip, preferences, laneLabel) {
  const total = totalPrice(trip.price);
  const bullets = [];

  bullets.push(`It matches ${preferences.vibe} vibes without pretending to be spiritually profound about it.`);
  bullets.push(`It stays within your budget math, or at least close enough to look emotionally available.`);
  bullets.push(`Flight + hotel + car still add up cleanly, which is apparently a high bar for travel plans.`);
  bullets.push(`The sports bragging rights here are legitimately solid, not the usual fake local-pride filler.`);

  if (laneLabel === "Ready-Made Deals") {
    bullets.push(
      trip.tags.includes(preferences.vibe)
        ? "This was ranked high because your past choices made the algorithm look smarter than it probably is."
        : "This surfaced because the price-to-vibe ratio is doing just enough damage to be compelling."
    );
  }

  if (total <= preferences.budget) {
    bullets.push(`It is under budget by $${preferences.budget - total}, so the algorithm is being unusually polite.`);
  }

  return bullets.slice(0, 5);
}

function createCard(card, preferences, lane) {
  const budget = preferences.budget;
  const total = totalPrice(card.price);
  const budgetClass = total <= budget ? "under-budget" : "over-budget";
  const budgetLabel =
    total <= budget
      ? `$${budget - total} under budget`
      : `$${total - budget} over budget`;
  const teaserText = preferences.aiMe ? buildAiReviewSnippet(card, preferences) : card.teaser;

  return `
    <article class="card" data-package-id="${card.id}" data-lane="${lane}" tabindex="0" role="button" aria-label="Open details for ${card.title}">
      <img src="${card.image}" alt="${card.destination}" loading="lazy" />
      <div class="card-body">
        <h3>${card.title}</h3>
        <p>${card.destination}</p>
        <p class="price">$${total}</p>
        <div class="breakdown">
          <span class="badge">Flight $${card.price.flight}</span>
          <span class="badge">Hotel $${card.price.hotel}</span>
          <span class="badge">Car $${card.price.car}</span>
        </div>
        <div class="tags">${card.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
        <p>${teaserText}</p>
        <p class="${budgetClass}">${budgetLabel}</p>
        <div class="actions">
          <button class="btn btn-secondary" data-detail-id="${card.id}" type="button">View Details</button>
          <button class="btn btn-primary" data-book="${card.title}" data-lane="${lane}" type="button">Book in One Click</button>
        </div>
      </div>
    </article>
  `;
}

function toTitleCase(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function getCarouselImages(trip) {
  const city = trip.destination.split(",")[0].trim();
  return [
    trip.image,
    seededImage(`${trip.id}-skyline`),
    seededImage(`${trip.id}-travel`)
  ];
}

function renderCarousel() {
  if (!activeCarouselImages.length) return;

  detailsImage.src = activeCarouselImages[activeCarouselIndex];
  attachImageFallback(detailsImage, `${selectedPackageId || "trip"}-details`);
  carouselCount.textContent = `${activeCarouselIndex + 1}/${activeCarouselImages.length}`;
  carouselDots.innerHTML = activeCarouselImages
    .map(
      (_, index) =>
        `<button class="carousel-dot ${index === activeCarouselIndex ? "active" : ""}" data-dot-index="${index}" type="button" aria-label="Go to photo ${index + 1}"></button>`
    )
    .join("");
}

function buildWhyMatches(trip, preferences, laneLabel) {
  if (preferences.aiMe) {
    return buildAiWhyMatches(trip, preferences, laneLabel);
  }

  const bullets = [];
  const total = totalPrice(trip.price);
  const priorTrips = userHistories[preferences.profile] || [];

  if (trip.tags.includes(preferences.vibe)) {
    bullets.push(`It matches your selected vibe: ${toTitleCase(preferences.vibe)}.`);
  }

  if (trip.tags.includes(preferences.tripType)) {
    bullets.push(`This package is tuned for ${preferences.tripType} travel.`);
  }

  if (total <= preferences.budget) {
    bullets.push(`It stays within your budget by $${preferences.budget - total}.`);
  } else {
    bullets.push(`It is only $${total - preferences.budget} above your budget and still one of the best-fit options.`);
  }

  bullets.push(`Travel time (${trip.travelHours}h) fits your max limit of ${preferences.maxTravelHours}h.`);

  if (laneLabel === "Ready-Made Deals") {
    if (priorTrips.length > 0) {
      bullets.push("It aligns with your past trip patterns, so this is a familiar win with a fresh twist.");
    } else {
      bullets.push("You are a new traveler profile, so this surfaced as one of the best value deals first.");
    }
  }

  return bullets.slice(0, 5);
}

function renderResults(preferences) {
  currentPreferences = preferences;
  const recommended = recommendPackages(preferences);
  const deals = rankPrecreatedDeals(preferences);

  recommendedContainer.innerHTML = recommended
    .map((card) => createCard(card, preferences, "recommended"))
    .join("");

  dealsContainer.innerHTML = deals
    .map((card) => createCard(card, preferences, "deals"))
    .join("");

  // Ensure card images always render by swapping failed loads to deterministic fallbacks.
  document
    .querySelectorAll("article.card[data-package-id] img")
    .forEach((img) => {
      const card = img.closest("article[data-package-id]");
      const seed = card?.getAttribute("data-package-id") || "getaway";
      attachImageFallback(img, `${seed}-card`);
    });
}

function readPreferences() {
  const budget = Number(document.querySelector("#budget").value);
  const vibe = document.querySelector("#vibe").value;
  const tripType = document.querySelector("#tripType").value;
  const profile = document.querySelector("#profile").value;
  const maxTravelHours = Number(document.querySelector("#maxTravelHours").value);
  const aiMe = document.querySelector("#aiMe")?.checked ?? false;

  return { budget, vibe, tripType, profile, maxTravelHours, aiMe };
}

function openDetails(packageId, laneLabel) {
  const trip = getPackageById(packageId);
  if (!trip) return;
  const booking = mockBookingData(trip);
  const total = totalPrice(trip.price);

  selectedPackageId = packageId;
  activeCarouselImages = getCarouselImages(trip);
  activeCarouselIndex = 0;
  renderCarousel();
  detailsImage.alt = trip.destination;
  detailsEyebrow.textContent = laneLabel;
  detailsTitle.textContent = `${trip.title} - ${trip.destination}`;
  detailsPitch.textContent = currentPreferences.aiMe
    ? trip.details.unhingedReview
    : trip.details.pitch;
  detailsFlight.innerHTML = currentPreferences.aiMe
    ? `<strong>${booking.flight.provider} ${booking.flight.number}</strong><br>${booking.flight.route}<br>Cost: $${booking.flight.cost}`
    : trip.details.flight;
  detailsHotel.innerHTML = currentPreferences.aiMe
    ? `<strong>${booking.hotel.provider}</strong><br>${booking.hotel.room}<br>Cost: $${booking.hotel.cost}`
    : trip.details.hotel;
  detailsCar.innerHTML = currentPreferences.aiMe
    ? `<strong>${booking.car.provider}</strong><br>${booking.car.class}<br>Cost: $${booking.car.cost}`
    : trip.details.car;
  detailsSports.innerHTML = trip.details.sports.map((sport) => `<li>${sport}</li>`).join("");
  detailsTotalProof.textContent = `Trip total proof: Flight $${booking.flight.cost} + Hotel $${booking.hotel.cost} + Car $${booking.car.cost} = $${total} advertised total.`;
  detailsWhy.innerHTML = buildWhyMatches(trip, currentPreferences, laneLabel)
    .map((line) => `<li>${line}</li>`)
    .join("");

  detailsDialog.showModal();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  renderResults(readPreferences());
});

surpriseBtn.addEventListener("click", () => {
  const budgetInput = document.querySelector("#budget");
  const vibeInput = document.querySelector("#vibe");
  const vibes = ["chill", "foodie", "adventure", "nightlife", "romantic"];

  budgetInput.value = Math.floor(700 + Math.random() * 1200);
  vibeInput.value = vibes[Math.floor(Math.random() * vibes.length)];

  renderResults(readPreferences());
});

document.body.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  const detailButton = target.closest("button[data-detail-id]");
  if (detailButton instanceof HTMLButtonElement) {
    const detailId = detailButton.dataset.detailId;
    if (!detailId) return;

    const card = detailButton.closest("article[data-lane]");
    const laneLabel = card?.dataset.lane === "deals" ? "Ready-Made Deals" : "Recommended";
    openDetails(detailId, laneLabel);
    return;
  }

  const bookButton = target.closest("button[data-book]");
  if (bookButton instanceof HTMLButtonElement) {
    const packageName = bookButton.dataset.book;
    if (!packageName) return;

    const lane = bookButton.dataset.lane === "deals" ? "Ready-Made Deals" : "Recommended";
    bookingMessage.textContent = `POC: This would launch checkout for ${packageName} from ${lane}.`;
    bookingDialog.showModal();
    return;
  }

  const card = target.closest("article[data-package-id]");
  if (card instanceof HTMLElement) {
    const packageId = card.dataset.packageId;
    if (!packageId) return;

    const laneLabel = card.dataset.lane === "deals" ? "Ready-Made Deals" : "Recommended";
    openDetails(packageId, laneLabel);
  }
});

document.body.addEventListener("keydown", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  if (event.key !== "Enter" && event.key !== " ") return;

  const card = target.closest("article[data-package-id]");
  if (!(card instanceof HTMLElement)) return;

  event.preventDefault();
  const packageId = card.dataset.packageId;
  if (!packageId) return;

  const laneLabel = card.dataset.lane === "deals" ? "Ready-Made Deals" : "Recommended";
  openDetails(packageId, laneLabel);
});

const aiMeCheckbox = document.querySelector("#aiMe");
if (aiMeCheckbox) {
  aiMeCheckbox.addEventListener("change", () => {
    currentPreferences = readPreferences();
    if (selectedPackageId && detailsDialog.open) {
      const laneLabel = detailsEyebrow.textContent || "Recommended";
      openDetails(selectedPackageId, laneLabel);
    }
  });
}

closeDialog.addEventListener("click", () => bookingDialog.close());
closeDetailsDialog.addEventListener("click", () => detailsDialog.close());

carouselPrev.addEventListener("click", () => {
  if (!activeCarouselImages.length) return;
  activeCarouselIndex =
    (activeCarouselIndex - 1 + activeCarouselImages.length) % activeCarouselImages.length;
  renderCarousel();
});

carouselNext.addEventListener("click", () => {
  if (!activeCarouselImages.length) return;
  activeCarouselIndex = (activeCarouselIndex + 1) % activeCarouselImages.length;
  renderCarousel();
});

carouselDots.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;

  const dotIndex = Number(target.dataset.dotIndex);
  if (Number.isNaN(dotIndex)) return;

  activeCarouselIndex = dotIndex;
  renderCarousel();
});

detailsBookBtn.addEventListener("click", () => {
  if (!selectedPackageId) return;
  const trip = getPackageById(selectedPackageId);
  if (!trip) return;

  detailsDialog.close();
  bookingMessage.textContent = `POC: This would launch checkout for ${trip.title} from Destination Details.`;
  bookingDialog.showModal();
});

renderResults(readPreferences());

