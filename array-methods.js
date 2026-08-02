let favoriteCities = ["New Orleans", "Québec City", "Portland, ME", "Manchester", "Edinburgh"];
favoriteCities.forEach(city => {
    console.log(city.toUpperCase()); /*outputs NEW ORLEANS QUÉBEC CITY PORTLAND, ME MANCHESTER EDINBURGH */
});

let numbers = [1, 2, 3, 4, 5];
let squares = numbers.map(num => num * num);
console.log(squares); /* Outputs [ 1, 4, 9, 16, 25 ] */

let scores = [85, 42, 90, 75, 30, 100];
let highScores = scores.filter(num => num >= 80);
console.log(highScores); /* Outputs [ 85, 90, 100 ] */

let favoriteFood = ["Quesadilla", "Cucumber-Tomato Salad", "Ice Cream", "Pizza", "Baked Mostaccioli", "Veggie Sandwich", "Salsa Eggs"];
console.log(`Food Choice: #${favoriteFood.findIndex(food => food.length > 4) + 1}) ${favoriteFood.find(food => food.length > 4)}`); /* Outputs Food Choice: #1) Quesadilla */

let temperatures = [75, 73, 78, 80, 72, 90, 45];
let above90 = temperatures.some(temp => temp > 90);
let above50 = temperatures.every(temp => temp > 50);
console.log([above90, above50]); /* Outputs [ false, false ] */

let prices = [2.99, 3.97, 14.99, 10.99]
let budget = 20;
let totalCost = prices.reduce((runningTotal, price) => {
    return runningTotal + price;
}, 0);
console.log(totalCost);
if (totalCost > budget) {
    console.log("You're over budget.")
}
else {
    console.log("You're within budget.");
};