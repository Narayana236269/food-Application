const display_item = document.getElementById("items");

const main_food = document.getElementById("main_food_img");

const food_name = document.getElementById("food_name");

const food_price = document.getElementById("food_price");

// Food Details
const food_array = [
  {
    name: "Classic Burger",
    price: "₹129",
    image: "./food1.png",
  },

  {
    name: "Special Pizza",
    price: "₹199",
    image: "./food2.png",
  },

  {
    name: "Crispy Sandwich",
    price: "₹99",
    image: "./food3.png",
  },

  {
    name: "French Fries",
    price: "₹79",
    image: "./food4.png",
  },
];

// Display Food Cards
food_array.forEach((food, index) => {
  const html = `
        <button class="food-card ${index === 0 ? "active" : ""}"
                type="button"
                data-index="${index}">

            <img src="${food.image}" alt="${food.name}">

            <h3>${food.name}</h3>

            <p>${food.price}</p>

        </button>
    `;

  display_item.insertAdjacentHTML("beforeend", html);
});

// Change Main Food Details
display_item.addEventListener("click", function (event) {
  const selected_card = event.target.closest(".food-card");

  if (!selected_card) {
    return;
  }

  const index = Number(selected_card.dataset.index);

  const selected_food = food_array[index];

  // Change Image
  main_food.src = selected_food.image;

  // Change Food Name
  food_name.textContent = selected_food.name;

  // Change Price
  food_price.textContent = selected_food.price;

  // Remove Previous Active Class
  document.querySelectorAll(".food-card").forEach((card) => {
    card.classList.remove("active");
  });

  // Add Active Class to Selected Card
  selected_card.classList.add("active");
});
