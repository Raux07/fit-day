import { sendMessage } from "../bot/bot.js";

let generateBtn = document.querySelector('#generate-breakfast')







const drinks = [
  { name: "Вода", protein: 0, fat: 0, carbs: 0 },
  { name: "Зеленый чай", protein: 0, fat: 0, carbs: 0 },
  { name: "Травяной чай", protein: 0, fat: 0, carbs: 0 },
  { name: "Смузи из ягод", protein: 2, fat: 1, carbs: 18 },
  { name: "Свежевыжатый сок", protein: 1, fat: 0, carbs: 20 },
];

let desserts = [
  { name: "Фруктовый салат", protein: 2, fat: 0.5, carbs: 20 },
  { name: "Йогурт без сахара", protein: 5, fat: 3, carbs: 4 },
  { name: "Орехи с медом", protein: 10, fat: 20, carbs: 25 },
  { name: "Темный шоколад 70%", protein: 7, fat: 45, carbs: 33 },
  { name: "Творог с ягодами", protein: 16, fat: 5, carbs: 8 },
];

let food = [
  { name: "Куриная грудка", protein: 31, fat: 3.5, carbs: 0 },
  { name: "Лосось", protein: 20, fat: 13, carbs: 0 },
  { name: "Овсянка", protein: 12, fat: 6, carbs: 60 },
  { name: "Бурый рис", protein: 7, fat: 1.5, carbs: 75 },
  { name: "Овощной салат", protein: 2, fat: 4, carbs: 10 },
];



function getRandomItem() {
let randomint = Math.floor(Math.random() * 5);
let protein = 0;
let fats = 0;
let carbs = 0;

let pickedFood = food[randomint];
let pickedDrink = drinks[randomint];
let pickedDessert = desserts[randomint];
 
protein = pickedFood.protein + pickedDrink.protein + pickedDessert.protein;
fats = pickedFood.fat + pickedDrink.fat + pickedDessert.fat;
carbs = pickedFood.carbs + pickedDrink.carbs + pickedDessert.carbs;

  let temp = `
      Подготовили для вас вкусный и сбалансированный зактрак 🥑 \n
        🍷${pickedDrink.name} \n
        🥐 ${pickedFood.name} \n
        🍰 ${pickedDessert.name} \n
        
        📈БЖУ: ${protein * 4 + fats * 9 + carbs * 4} ккал\n\n
    `

sendMessage(temp)

}


generateBtn.addEventListener('click',()=>{
   getRandomItem()
})


