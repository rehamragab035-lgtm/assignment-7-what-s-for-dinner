
const meals = [
  {
    name: "Chicken Stir-Fry",
    description: "Quick and healthy stir-fry with colorful vegetables",
    image: "./assets/images/photo-13.avif",
    rating: 4.5,
    reviews: 324,
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Asian",
    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head, florets",
      "2 carrots, julienned",
      "3 tablespoons soy sauce",
      "2 tablespoons oyster sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "Fresh ginger, grated",
      "Vegetable oil for cooking"
    ],
    instructions: [
      "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
      "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
      "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
      "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
      "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
      "Serve immediately over steamed rice or noodles."
    ],
    nutrition: {
      Calories: "320 kcal",
      Protein: "34g",
      Carbohydrates: "18g",
      Fat: "12g",
      Fiber: "5g",
      Sodium: "840mg"
    },
    tips: [
      "Cut all ingredients before starting to cook",
      "Keep heat high for authentic stir-fry texture",
      "Don't overcrowd the wok or vegetables will steam",
      "Add cashews or peanuts for extra crunch"
    ]
  },
  {
    name: "BBQ Pulled Pork",
    description: "Slow-cooked tender pork in smoky barbecue sauce",
    image: "./assets/images/photo-6.avif",
    rating: 4.7,
    reviews: 412,
    prepTime: 15,
    cookTime: 240,
    servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "1kg pork shoulder",
      "1 cup BBQ sauce",
      "1/2 cup apple cider vinegar",
      "2 tablespoons brown sugar",
      "1 tablespoon paprika",
      "1 tablespoon garlic powder",
      "Burger buns",
      "Coleslaw for serving"
    ],
    instructions: [
      "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
      "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
      "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
      "Remove pork and shred with two forks. Discard excess fat.",
      "Return shredded pork to slow cooker, mix with BBQ sauce.",
      "Serve on burger buns topped with coleslaw."
    ],
    nutrition: {
      Calories: "620 kcal",
      Protein: "48g",
      Carbohydrates: "52g",
      Fat: "22g",
      Fiber: "3g",
      Sodium: "1180mg"
    },
    tips: [
      "Use pork shoulder for best results - it stays moist",
      "Let pork rest before shredding for juicier meat",
      "Make your own BBQ sauce for better flavor",
      "Leftovers freeze well for up to 3 months"
    ]
  },
  {
    name: "Caprese Sandwich",
    description: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    image: "./assets/images/photo-15.avif",
    rating: 4.5,
    reviews: 189,
    prepTime: 10,
    cookTime: 5,
    servings: 2,
    difficulty: "Easy",
    cuisine: "Italian",
    ingredients: [
      "1 ciabatta bread",
      "200g fresh mozzarella, sliced",
      "2 large tomatoes, sliced",
      "Fresh basil leaves",
      "3 tablespoons pesto",
      "2 tablespoons balsamic glaze",
      "Olive oil",
      "Salt and pepper"
    ],
    instructions: [
      "Slice ciabatta bread in half horizontally.",
      "Toast bread lightly until just crispy.",
      "Spread pesto on both sides of bread.",
      "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
      "Drizzle with olive oil and balsamic glaze. Season with salt and pepper."
    ],
    nutrition: {
      Calories: "480 kcal",
      Protein: "22g",
      Carbohydrates: "48g",
      Fat: "22g",
      Fiber: "3g",
      Sodium: "680mg"
    },
    tips: [
      "Use ripe, in-season tomatoes for best flavor",
      "Buffalo mozzarella is traditional but harder to slice",
      "Toast bread lightly - not too crispy",
      "Add prosciutto or salami for a heartier sandwich"
    ]
  },
  {
    name: "Teriyaki Chicken Bowl",
    description: "Sweet and savory chicken over rice with vegetables",
    image: "./assets/images/photo-2.avif",
    rating: 4.7,
    reviews: 367,
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    difficulty: "Easy",
    cuisine: "Asian",
    ingredients: [
      "400g chicken thighs, sliced",
      "1/2 cup teriyaki sauce",
      "2 cups cooked rice",
      "1 broccoli head, florets",
      "1 carrot, julienned",
      "Sesame seeds",
      "Green onions, sliced",
      "1 tablespoon sesame oil"
    ],
    instructions: [
      "Heat sesame oil in a pan. Cook chicken until browned on all sides.",
      "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
      "Meanwhile, steam broccoli and carrots until tender-crisp.",
      "Divide rice between bowls.",
      "Top with teriyaki chicken and steamed vegetables.",
      "Garnish with sesame seeds and green onions. Serve hot."
    ],
    nutrition: {
      Calories: "540 kcal",
      Protein: "42g",
      Carbohydrates: "58g",
      Fat: "14g",
      Fiber: "4g",
      Sodium: "1240mg"
    },
    tips: [
      "Use chicken thighs for juicier meat",
      "Make homemade teriyaki sauce for better flavor control",
      "Add edamame for extra protein",
      "Meal prep by cooking rice and chicken ahead"
    ]
  },
  {
    name: "Chicken Tikka Masala",
    description: "Rich and creamy Indian curry with tender chicken pieces",
    image: "./assets/images/photo-8.avif",
    rating: 4.7,
    reviews: 389,
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    difficulty: "Intermediate",
    cuisine: "Indian",
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish"
    ],
    instructions: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, saute onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice."
    ],
    nutrition: {
      Calories: "450 kcal",
      Protein: "38g",
      Carbohydrates: "24g",
      Fat: "22g",
      Fiber: "4g",
      Sodium: "760mg"
    },
    tips: [
      "Marinate chicken overnight for deeper flavor",
      "Use full-fat coconut cream for richest sauce",
      "Adjust spice level by varying the tikka paste amount",
      "Serve with naan bread and basmati rice"
    ]
  },
  {
    name: "Beef Tacos",
    description: "Flavorful Mexican tacos with seasoned ground beef",
    image: "./assets/images/photo-7.avif",
    rating: 4.6,
    reviews: 278,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion, diced",
      "2 tablespoons taco seasoning",
      "Shredded lettuce",
      "Diced tomatoes",
      "Shredded cheddar cheese",
      "Sour cream",
      "Salsa"
    ],
    instructions: [
      "Heat a pan over medium heat and cook the diced onion until soft.",
      "Add the ground beef and cook until browned, breaking it apart.",
      "Stir in the taco seasoning and a little water. Simmer for 5 minutes.",
      "Warm the taco shells in the oven for 3 minutes.",
      "Fill each shell with beef, lettuce, tomatoes and cheese.",
      "Top with sour cream and salsa, then serve."
    ],
    nutrition: {
      Calories: "430 kcal",
      Protein: "26g",
      Carbohydrates: "32g",
      Fat: "21g",
      Fiber: "4g",
      Sodium: "720mg"
    },
    tips: [
      "Drain the extra fat from the beef before adding the seasoning",
      "Warm the taco shells so they do not crack",
      "Add the toppings right before serving to keep them fresh",
      "Squeeze a little lime juice on top for extra flavor"
    ]
  },
  {
    name: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings",
    image: "./assets/images/photo-9.avif",
    rating: 4.6,
    reviews: 421,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "500g ground beef (80/20)",
      "4 burger buns",
      "4 slices cheddar cheese",
      "Lettuce leaves",
      "Tomato slices",
      "Red onion, sliced",
      "Pickles",
      "Burger sauce or condiments"
    ],
    instructions: [
      "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
      "Season patties generously with salt and pepper on both sides.",
      "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
      "Add cheese slices in the last minute of cooking and cover to melt.",
      "Toast burger buns lightly on the grill or in a pan.",
      "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."
    ],
    nutrition: {
      Calories: "650 kcal",
      Protein: "38g",
      Carbohydrates: "42g",
      Fat: "35g",
      Fiber: "2g",
      Sodium: "920mg"
    },
    tips: [
      "Don't press down on burgers while cooking - keeps them juicy",
      "Make indent in center to prevent burger from puffing up",
      "Let patties rest for 2-3 minutes before serving",
      "Toast buns for better texture and flavor"
    ]
  },
  {
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    image: "./assets/images/photo-10.avif",
    rating: 4.8,
    reviews: 234,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Italian",
    ingredients: [
      "400g spaghetti pasta",
      "150g pancetta or bacon, diced",
      "4 large eggs",
      "100g grated Parmesan cheese",
      "2 cloves garlic",
      "Black pepper and salt"
    ],
    instructions: [
      "Boil the spaghetti in salted water until al dente.",
      "Fry the pancetta with garlic until crispy.",
      "Whisk the eggs with the Parmesan and black pepper.",
      "Drain the pasta and mix it with the pancetta off the heat.",
      "Pour in the egg mixture and toss quickly until creamy."
    ],
    nutrition: {
      Calories: "520 kcal",
      Protein: "28g",
      Carbohydrates: "62g",
      Fat: "18g",
      Fiber: "3g",
      Sodium: "680mg"
    },
    tips: [
      "Use room temperature eggs for a smoother sauce consistency",
      "Take the pan off the heat before adding the eggs",
      "Save a cup of pasta water to loosen the sauce",
      "Grate the Parmesan fresh for the best flavor"
    ]
  }
];




const mealImage = document.getElementById("mealImage");
const mealRating = document.getElementById("mealRating");
const mealReviews = document.getElementById("mealReviews");
const prepTime = document.getElementById("prepTime");
const cookTime = document.getElementById("cookTime");
const servings = document.getElementById("servings");
const mealDifficulty = document.getElementById("mealDifficulty");
const mealCuisine = document.getElementById("mealCuisine");
const mealName = document.getElementById("mealName");
const mealDescription = document.getElementById("mealDescription");
const timeWarning = document.getElementById("timeWarning");
const ingredientsList = document.getElementById("ingredientsList");
const instructionsList = document.getElementById("instructionsList");
const nutritionGrid = document.getElementById("nutritionGrid");
const tipsList = document.getElementById("tipsList");
const pickBtn = document.getElementById("pickBtn");
const saveBtn = document.getElementById("saveBtn");


let currentIndex = -1;


function getRandomIndex() {
  let index = Math.floor(Math.random() * meals.length);


  while (index === currentIndex) {
    index = Math.floor(Math.random() * meals.length);
  }

  return index;
}


function showTab(name) {
  const names = ["ingredients", "instructions", "nutrition", "tips"];
  const boxes = document.querySelectorAll(".tab-content");
  const buttons = document.querySelectorAll(".tab-btn");

  for (let i = 0; i < boxes.length; i++) {
    boxes[i].classList.add("hidden");
    boxes[i].style.display = "none";
    buttons[i].classList.remove("active");
  }

  const position = names.indexOf(name);
  boxes[position].classList.remove("hidden");
  boxes[position].style.display = "block";
  buttons[position].classList.add("active");
}


function makeNutritionItem(name, value, icon, color) {
  return (
    '<div class="nutrition-item">' +
    '<div class="nutrition-icon ' + color + '"><i class="fa-solid ' + icon + '"></i></div>' +
    '<span class="nutrition-name">' + name + "</span>" +
    '<span class="nutrition-value">' + value + "</span>" +
    "</div>"
  );
}


function displayMeal(meal) {
  // image and simple text
  mealImage.src = meal.image;
  mealName.textContent = meal.name;
  mealDescription.textContent = meal.description;
  mealRating.textContent = meal.rating;
  mealReviews.textContent = meal.reviews;
  prepTime.textContent = meal.prepTime + " min";
  cookTime.textContent = meal.cookTime + " min";
  servings.textContent = meal.servings + " people";
  mealDifficulty.textContent = meal.difficulty;
  mealCuisine.textContent = meal.cuisine;
  saveBtn.classList.remove("saved");


  const totalTime = meal.prepTime + meal.cookTime;
  if (totalTime > 45) {
    timeWarning.classList.remove("hidden");
    timeWarning.style.display = "flex";
  } else {
    timeWarning.classList.add("hidden");
    timeWarning.style.display = "none";
  }


  ingredientsList.innerHTML = "";
  for (let i = 0; i < meal.ingredients.length; i++) {
    ingredientsList.innerHTML +=
      '<li><span class="num-circle">' + (i + 1) + "</span>" + meal.ingredients[i] + "</li>";
  }


  instructionsList.innerHTML = "";
  for (let i = 0; i < meal.instructions.length; i++) {
    instructionsList.innerHTML +=
      '<li><span class="num-square">' + (i + 1) + "</span><span>" + meal.instructions[i] + "</span></li>";
  }


  nutritionGrid.innerHTML = "";
  nutritionGrid.innerHTML += makeNutritionItem("Calories", meal.nutrition.Calories, "fa-fire", "ni-orange");
  nutritionGrid.innerHTML += makeNutritionItem("Protein", meal.nutrition.Protein, "fa-dumbbell", "ni-blue");
  nutritionGrid.innerHTML += makeNutritionItem("Carbohydrates", meal.nutrition.Carbohydrates, "fa-wheat-awn", "ni-yellow");
  nutritionGrid.innerHTML += makeNutritionItem("Fat", meal.nutrition.Fat, "fa-droplet", "ni-red");
  nutritionGrid.innerHTML += makeNutritionItem("Fiber", meal.nutrition.Fiber, "fa-seedling", "ni-green");
  nutritionGrid.innerHTML += makeNutritionItem("Sodium", meal.nutrition.Sodium, "fa-cube", "ni-pink");


  tipsList.innerHTML = "";
  for (let i = 0; i < meal.tips.length; i++) {
    tipsList.innerHTML +=
      '<li><span class="tip-check"><i class="fa-solid fa-check"></i></span>' + meal.tips[i] + "</li>";
  }


  showTab("ingredients");
}


pickBtn.onclick = function () {
  currentIndex = getRandomIndex();
  displayMeal(meals[currentIndex]);
};


const tabButtons = document.querySelectorAll(".tab-btn");
for (let i = 0; i < tabButtons.length; i++) {
  tabButtons[i].onclick = function () {
    showTab(tabButtons[i].getAttribute("data-tab"));
  };
}


saveBtn.onclick = function () {
  saveBtn.classList.toggle("saved");
};


currentIndex = getRandomIndex();
displayMeal(meals[currentIndex]);
