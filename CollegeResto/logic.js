var display_item = document.getElementById("items");
var main_food = document.getElementById("food");
var food_imgs = ["./food1.png", "./food2.png", "./food3.png", "./food4.png"];

let food_array = [];
var res_item = food_imgs.forEach((img) => {
  const html = `<button id="items_buttons" onclick="change_food('${img}')"
)><img src="${img}" id="items" alt="Food"></button>`;

  display_item.insertAdjacentHTML("beforeend", html);
  // food_display(img);
});

var change_food = function (updated_food) {
  console.log(updated_food);
  var display_food = `<img src="${updated_food}" alt="Delicious food" id="img" />`;
  main_food.insertAdjacentHTML("beforeend", display_food);
  console.log(updated_food);
};

// function food_display(inp_food) {
//   food_array.push(inp_food);
//   food_array.splice(inp_food[0], 1);
//   console.log(food_array);
// }
