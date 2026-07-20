// HERO QUOTES
let wasteCompleted = false;
const quotes = [
"🌍 Save Food Save Future",
"🥗 Eat Healthy Live Healthy",
"🏃 Stay Fit Stay Strong",
"💚 Healthy Children Healthy Nation",
"♻ Every Grain Matters",
"💧 Save Water, Save Food"
];

let quoteIndex = 0;

setInterval(function(){

let quote =
document.getElementById("quote");

if(quote){

quote.innerHTML =
quotes[quoteIndex];

quoteIndex++;

if(quoteIndex >= quotes.length){

quoteIndex = 0;

}

}

},3000);
if (!sessionStorage.getItem("newSession")) {

    localStorage.removeItem("saveFoodPoints");
    localStorage.removeItem("healthyPoints");
    localStorage.removeItem("stayFitPoints");

    localStorage.removeItem("memoryPoints");
    localStorage.removeItem("spinWheelPoints");
    localStorage.removeItem("puzzlePoints");
    localStorage.removeItem("scramblePoints");
    localStorage.removeItem("trueFalsePoints");
    localStorage.removeItem("guessFoodPoints");
    localStorage.removeItem("foodCoinPoints");
    localStorage.removeItem("gamePoints");

    sessionStorage.setItem("newSession", "true");
}
// ===== Global Scores =====
let healthyActivityPoints =Number(localStorage.getItem("healthyActivityPoints")) || 0;
let healthyQuizPoints =Number(localStorage.getItem("healthyQuizPoints")) || 0;
let wasteGamePoints =Number(localStorage.getItem("wasteGamePoints")) || 0;
let foodQuizPoints =Number(localStorage.getItem("foodQuizPoints")) || 0;
let saveFoodPoints = wasteGamePoints + foodQuizPoints;
let healthyPoints = Number(localStorage.getItem("healthyPoints")) || 0;
let stayFitPoints = Number(localStorage.getItem("stayFitPoints")) || 0;
let memoryPoints = Number(localStorage.getItem("memoryPoints")) || 0;
let spinWheelPoints = Number(localStorage.getItem("spinWheelPoints")) || 0;
let puzzlePoints = Number(localStorage.getItem("puzzlePoints")) || 0;
let scramblePoints = Number(localStorage.getItem("scramblePoints")) || 0;
let trueFalsePoints = Number(localStorage.getItem("trueFalsePoints")) || 0;
let guessFoodPoints = Number(localStorage.getItem("guessFoodPoints")) || 0;
let foodCoinPoints = Number(localStorage.getItem("foodCoinPoints")) || 0;
let gamePoints = Number(localStorage.getItem("gamePoints")) || 0;

function getTotalAwarenessPoints(){

    let gamePoints =
    memoryPoints +
    spinWheelPoints +
    puzzlePoints +
    scramblePoints +
    trueFalsePoints +
    guessFoodPoints +
    foodCoinPoints;

    return saveFoodPoints +
           healthyPoints +
           stayFitPoints +
           gamePoints;
}
// SAVE FOOD FUNCTIONS
// =====================

function showFoodFact(){

const facts=[

"Food waste causes environmental damage.",
"One-third of food produced is wasted.",
"Saving food saves water and energy.",
"Food waste increases greenhouse gases.",
"Farmers work hard to produce food.",
"Reducing waste helps fight hunger.",
"Food waste fills landfills quickly.",
"Every grain of rice matters.",
"Saving food saves money.",
"Planning meals reduces waste.",
"Composting helps the environment.",
"Food production uses huge amounts of water.",
"Leftovers can become new meals.",
"Sharing food helps communities.",
"Proper storage keeps food fresh longer.",
"Food waste contributes to climate change.",
"Vegetable scraps can be composted.",
"Buying only what you need reduces waste.",
"Awareness can reduce food loss.",
"Food is valuable and should be respected."

];

let random=
Math.floor(Math.random()*facts.length);

document.getElementById("foodFact").innerHTML=
facts[random];

}

function reuseIdeas() {

const ideas = [

{
text:"🍎 Use leftover fruits to make a healthy fruit salad.",
image:"images/fruitsalad.jpg"
},

{
text:"🥗 Mix leftover vegetables into a fresh salad.",
image:"images/vegetablesalad.jpg"
},

{
text:"🍲 Make a nutritious vegetable soup.",
image:"images/vegetablesoup.jpg"
},

{
text:"🌱 Add leftover sprouts to create a healthy bowl.",
image:"images/sproutsbowl.jpg"
},

{
text:"🥣 Use leftover vegetables in healthy oats upma.",
image:"images/oatsupma.jpg"
},

{
text:"🍋 Turn leftover rice into healthy lemon rice.",
image:"images/lemonrice.jpg"
},

{
text:"🍚 Prepare vegetable khichdi using leftover rice and vegetables.",
image:"images/vegetablekhichdi.jpg"
},

{
text:"🥛 Mix leftover fruits with yogurt for a healthy snack.",
image:"images/fruityogurt.jpg"
},

{
text:"🌯 Fill whole-wheat wraps with leftover vegetables.",
image:"images/vegetablewrap.jpg"
},

{
text:"🌾 Prepare a healthy millet and vegetable salad.",
image:"images/milletsalad.jpg"
}

];

const random = ideas[Math.floor(Math.random() * ideas.length)];

document.getElementById("reuseResult").innerHTML = random.text;

const img = document.getElementById("reuseImage");
img.src = random.image;
img.style.display = "block";
}

function mealPlanner(){

const meals=[

"Rice + Dal + Vegetables",
"Chapati + Curry + Salad",
"Vegetable Pulao + Curd",
"Idli + Sambar",
"Healthy Fruit Breakfast",
"Oats + Banana",
"Milk + Fruits",
"Poha + Juice",
"Upma + Curd",
"Vegetable Sandwich",
"Brown Rice + Curry",
"Roti + Dal",
"Paneer Salad",
"Sprouts Bowl",
"Fruit Smoothie",
"Vegetable Soup",
"Corn Salad",
"Dosa + Chutney",
"Khichdi",
"Mixed Vegetable Bowl"

];

let random=
Math.floor(Math.random()*meals.length);

document.getElementById("mealResult").innerHTML=
meals[random];

}

function portionControl() {

let people = document.getElementById("peopleCount").value;

if (people == "" || people <= 0) {
    document.getElementById("portionResult").innerHTML =
    "⚠️ Please enter the number of people.";
    return;
}

let rice = people;
let rotis = people * 2;
let salad = Math.ceil(people / 2);

document.getElementById("portionResult").innerHTML =
`🍽 Food Quantity Guide for ${people} People<br><br>
🍚 Rice: ${rice} cups<br>
🫓 Rotis: ${rotis}<br>
🥗 Salad: ${salad} bowls<br>
💧 Water: ${people} glasses<br><br>
✅ Preparing the right amount helps reduce food waste.`;
}

function dailyFoodTip() {

const tips = [
"Store food correctly",
"Use leftovers wisely",
"Plan meals ahead",
"Buy only what you need",
"Freeze extra food"
];

let random = Math.floor(Math.random() * tips.length);

document.getElementById("foodTip").innerHTML = tips[random];
}

// =====================
// POINTS
// =====================

let awarenessPoints = 0;

function wasteGame(){

    const questions = [

        {question:"Which bin should a plastic bottle go to?\nType: recycle or compost",answer:"recycle"},
        {question:"Which bin should a banana peel go to?\nType: recycle or compost",answer:"compost"},
        {question:"Which bin should a newspaper go to?\nType: recycle or compost",answer:"recycle"},
        {question:"Which bin should vegetable scraps go to?\nType: recycle or compost",answer:"compost"},
        {question:"Which bin should a glass bottle go to?\nType: recycle or compost",answer:"recycle"},
        {question:"Which bin should tea leaves go to?\nType: recycle or compost",answer:"compost"},
        {question:"Which bin should a cardboard box go to?\nType: recycle or compost",answer:"recycle"},
        {question:"Which bin should egg shells go to?\nType: recycle or compost",answer:"compost"},
        {question:"Which bin should an aluminum can go to?\nType: recycle or compost",answer:"recycle"},
        {question:"Which bin should fruit peels go to?\nType: recycle or compost",answer:"compost"}

    ];

    let random =
    questions[Math.floor(Math.random() * questions.length)];

    let userAnswer = prompt(random.question);

    if(userAnswer == null){
        return;
    }

    userAnswer = userAnswer.trim().toLowerCase();

    if(userAnswer === random.answer){

        // Replace previous Waste Game score
       wasteGamePoints = 10;
localStorage.setItem("wasteGamePoints", wasteGamePoints);

saveFoodPoints = wasteGamePoints + foodQuizPoints;
localStorage.setItem("saveFoodPoints", saveFoodPoints);
        showSectionPoints();

        document.getElementById("wasteGameResult").innerHTML =
"✅ Correct!<br>⭐ Section Score: 10/10";

    }else{

        // Reset score if wrong
       wasteGamePoints = 0;
localStorage.setItem("wasteGamePoints", wasteGamePoints);

saveFoodPoints = wasteGamePoints + foodQuizPoints;
localStorage.setItem("saveFoodPoints", saveFoodPoints);

        showSectionPoints();

        document.getElementById("wasteGameResult").innerHTML =
        "❌ Wrong!<br>✅ Correct Answer: " + random.answer;

    }

}

function foodQuiz() {

const questions = [

["Is wasting food good? (yes/no)", "no"],
["Should we take only the food we can eat? (yes/no)", "yes"],
["Can leftover food be reused? (yes/no)", "yes"],
["Does saving food help the environment? (yes/no)", "yes"],
["Should we throw away edible food? (yes/no)", "no"],
["Is rice a food item? (yes/no)", "yes"],
["Can food waste increase pollution? (yes/no)", "yes"],
["Should we respect farmers' efforts? (yes/no)", "yes"],
["Is composting food scraps useful? (yes/no)", "yes"],
["Should we waste water used to grow food? (yes/no)", "no"],
["Can food be donated to needy people? (yes/no)", "yes"],
["Is overeating and wasting food a good habit? (yes/no)", "no"],
["Should fruits and vegetables be eaten regularly? (yes/no)", "yes"],
["Does food waste affect the planet? (yes/no)", "yes"],
["Should we save every grain of rice? (yes/no)", "yes"],
["Can spoiled food be safely eaten? (yes/no)", "no"],
["Should we store food properly? (yes/no)", "yes"],
["Is sharing extra food a good habit? (yes/no)", "yes"],
["Does reducing food waste help society? (yes/no)", "yes"],
["Should we finish the food we take? (yes/no)", "yes"]

];

let score = 0;

// Shuffle questions
questions.sort(() => Math.random() - 0.5);

// Ask only 10 questions
for(let i = 0; i < 10; i++){

    let answer = prompt(
`Question ${i+1}/10

${questions[i][0]}

Options:
YES
NO
SKIP (Exit Quiz)`
    );

    if(answer === null || answer.toLowerCase() === "skip"){

        document.getElementById("quizResult").innerHTML =
        `🚪 Quiz Exited<br>🏆 Final Score: ${score}/10`;

        return;
    }

    if(answer.toLowerCase() === questions[i][1]){
        score++;
    }

}

// Replace previous quiz score instead of adding
foodQuizPoints = score * 2;
localStorage.setItem("foodQuizPoints", foodQuizPoints);

saveFoodPoints = wasteGamePoints + foodQuizPoints;
localStorage.setItem("saveFoodPoints", saveFoodPoints);
showSectionPoints();
updateDashboard();

document.getElementById("quizResult").innerHTML =
`🏆 Quiz Completed!<br>
✅ Correct Answers: ${score}/10<br>
⭐ Points Earned: ${score * 2}/20`;

}

function showPoints(){
document.getElementById("pointsResult").innerHTML =
awarenessPoints + " Points";
}

function showCertificate(){

    let total = getTotalAwarenessPoints();

    if(total < 150){

        alert("🔒 Score 150 points to unlock the certificate.");
        return;
    }

    document.getElementById("certificateBody").innerHTML = `
    <div style="
        border:8px solid gold;
        padding:30px;
        border-radius:20px;
        background:#fffbea;">

        <h1 style="color:#0B3D91;">🏆 Certificate of Achievement</h1>
<h2 style="color:#2E7D32;">Awareness For Young Minds</h2>

        <br>

        <h3 style="color:#444;">This Certificate is Proudly Presented To</h3>

        <h2 style="color:green;">
        Awareness Participant
        </h2>

        <p style="color:#555;font-size:18px;">
For successfully completing all awareness activities.
</p>
        <h3 style="color:#0D47A1;">
🍽 Save Food<br>
🥗 Eat Healthy<br>
🏃 Stay Fit
</h3>

        <br>

        <h2 style="color:#D35400;">
⭐ Total Score : ${total}/200
</h2>
 
<h2 style="color:#8E44AD;">
${getAwarenessBadge(total)}
</h2>

        <br>

        <h3 style="color:#E91E63;">
🎉 Congratulations! 🎉
</h3>
    </div>
    `;

    document.getElementById("certificatePopup").style.display = "block";
}
function closeCertificate(){

    document.getElementById("certificatePopup").style.display = "none";

}
function showProgress(){

let progress = Math.floor((awarenessPoints / 65) * 100);

document.getElementById("progressResult").innerHTML =
`⭐ ${awarenessPoints}/65 Points<br>
📈 ${progress}% Completed`;

}

// =====================
// EAT HEALTHY
// =====================
function healthyGuide(){

const guides = [

"🥗 Fill half your plate with fruits and vegetables.",

"💧 Drink at least 8 glasses of water every day.",

"🌾 Choose whole grains instead of refined foods.",

"🍎 Eat a variety of colorful fruits and vegetables.",

"🥛 Include milk, curd, or other calcium-rich foods.",

"💪 Add protein-rich foods like eggs, dal, nuts, and beans.",

"🍔 Limit junk food, soft drinks, and excess sugar.",

"⏰ Eat meals on time and avoid skipping breakfast.",

"🍽 Take only the food you can finish to avoid waste.",

"😋 Practice mindful eating and chew food slowly."

];

let random =
Math.floor(Math.random()*guides.length);

document.getElementById("guideResult").innerHTML =
guides[random];

}

function dietChart(){

document.getElementById("dietChartResult").innerHTML =

`🥗 50% Fruits & Vegetables
<br>✔ Provide vitamins, minerals, and fiber.

<br><br>💪 25% Protein Foods
<br>✔ Help build muscles and repair the body.
<br>Examples: Eggs, Dal, Fish, Beans, Nuts.

<br><br>🌾 25% Whole Grains
<br>✔ Give energy for daily activities.
<br>Examples: Rice, Roti, Oats, Millets.

<br><br>💧 Water
<br>✔ Keeps the body hydrated and healthy.

<br><br>🥛 Dairy Foods
<br>✔ Strengthen bones and teeth with calcium.`;

}

function foodComparison(){

const foods = [

{
healthy:"🍎 Apple",
benefit:"Rich in fiber and vitamins. Improves digestion and immunity.",
junk:"🍬 Candy",
drawback:"High sugar content. Can cause tooth decay and weight gain."
},

{
healthy:"🥛 Milk",
benefit:"Strengthens bones and teeth with calcium.",
junk:"🥤 Soft Drink",
drawback:"Contains excess sugar and may weaken bones."
},

{
healthy:"🥕 Carrot",
benefit:"Improves eyesight and provides Vitamin A.",
junk:"🍟 French Fries",
drawback:"High in unhealthy fats and calories."
},

{
healthy:"🍌 Banana",
benefit:"Provides energy and potassium.",
junk:"🍩 Donut",
drawback:"High sugar and fat content."
},

{
healthy:"🥦 Broccoli",
benefit:"Boosts immunity and supports growth.",
junk:"🍔 Burger",
drawback:"High in saturated fat and salt."
},

{
healthy:"🍊 Orange",
benefit:"Rich in Vitamin C and improves immunity.",
junk:"🍫 Chocolate Bar",
drawback:"Too much sugar may lead to obesity."
},

{
healthy:"🥚 Egg",
benefit:"Provides protein for muscle growth.",
junk:"🍕 Pizza",
drawback:"Excess cheese and fat may cause weight gain."
},

{
healthy:"🌰 Nuts",
benefit:"Good fats that support heart health.",
junk:"🍜 Instant Noodles",
drawback:"High sodium and low nutrition."
},

{
healthy:"🥗 Salad",
benefit:"Rich in vitamins, minerals and fiber.",
junk:"🍗 Fried Chicken",
drawback:"High oil content and unhealthy fats."
},

{
healthy:"🍉 Watermelon",
benefit:"Keeps the body hydrated.",
junk:"🍦 Ice Cream",
drawback:"Contains excess sugar and calories."
}

];

let random =
foods[Math.floor(Math.random()*foods.length)];

document.getElementById("comparisonResult").innerHTML =

`<b>${random.healthy}</b><br>
✅ ${random.benefit}

<br><br>

<b>${random.junk}</b><br>
❌ ${random.drawback}`;
}

function vitaminInfo(){

const vitamins = [

{
name:"👀 Vitamin A",
image:"images/vitamin-a.jpg",
benefit:"Improves eyesight and keeps skin healthy.",
sources:"🥕 Carrot, 🥭 Mango, 🍠 Sweet Potato",
importance:"Helps children grow and maintain healthy vision."
},

{
name:"🛡️ Vitamin C",
image:"images/vitamin-c.jpg",
benefit:"Boosts immunity and helps fight infections.",
sources:"🍊 Orange, 🍋 Lemon, 🌿 Amla, 🥝 Guava",
importance:"Protects the body from illnesses."
},

{
name:"🦴 Vitamin D",
image:"images/vitamin-d.jpg",
benefit:"Strengthens bones and teeth.",
sources:"☀️ Sunlight, 🥛 Milk, 🥚 Eggs",
importance:"Helps the body absorb calcium."
},

{
name:"🩸 Iron",
image:"images/iron.jpg",
benefit:"Produces healthy blood cells.",
sources:"🥬 Spinach, 🍠 Beetroot, 🌴 Dates",
importance:"Prevents weakness and anemia."
},

{
name:"💪 Protein",
image:"images/protein.jpg",
benefit:"Builds muscles and repairs body tissues.",
sources:"🥚 Eggs, 🌰 Nuts, 🍛 Dal, 🐟 Fish",
importance:"Essential for growth and strength."
},

{
name:" Calcium",
image:"images/calcium.jpg",
benefit:"Makes bones and teeth strong.",
sources:"🥛 Milk, 🍶 Curd, 🧀 Cheese",
importance:"Supports healthy bone development."
},

{
name:"🌾 Fiber",
image:"images/fiber.jpg",
benefit:"Improves digestion.",
sources:"🍎 Fruits, 🥦 Vegetables, 🌾 Whole Grains",
importance:"Keeps the digestive system healthy."
},

{
name:"⚡ Carbohydrates",
image:"images/carbohydrates.jpg",
benefit:"Provides energy for daily activities.",
sources:"🍚 Rice, 🫓 Roti, 🥔 Potato",
importance:"Main source of energy for the body."
},

{
name:"❤️ Healthy Fats",
image:"images/fats.jpg",
benefit:"Supports heart and brain health.",
sources:"🥜 Nuts, 🌻 Seeds, 🥑 Avocado",
importance:"Helps the body absorb vitamins."
},

{
name:"🧠 Omega-3",
image:"images/omega3.jpg",
benefit:"Supports brain development and memory.",
sources:"🐟 Fish, 🌰 Walnuts, 🌱 Flax Seeds",
importance:"Important for learning and concentration."
}

];

let random =
vitamins[Math.floor(Math.random()*vitamins.length)];

document.getElementById("vitaminResult").innerHTML =

`<h4>${random.name}</h4>

<img src="${random.image}"
width="220"
style="border-radius:10px;margin:10px 0;">

<p><b>✅ Benefits:</b><br>
${random.benefit}</p>

<p><b>🍎 Food Sources:</b><br>
${random.sources}</p>

<p><b>💡 Why Important?</b><br>
${random.importance}</p>`;

}


function waterBenefits(){

let glasses =
document.getElementById("waterGlasses").value;

if(glasses == "" || glasses <= 0){

document.getElementById("waterResult").innerHTML =
"⚠️ Please enter the number of glasses.";
return;

}

let result = "";

if(glasses < 4){

result =
`❌ You drank ${glasses} glasses today.<br><br>
💧 Your body may not be getting enough hydration.<br>
⚠️ Drink more water for better health.<br><br>
📌 Recommended: 8–10 glasses per day.`;

}
else if(glasses < 8){

result =
`👍 You drank ${glasses} glasses today.<br><br>
✅ Good hydration level.<br>
💪 Helps digestion and energy.<br>
🧠 Improves concentration.<br><br>
📌 Recommended: 8–10 glasses per day.`;

}
else if(glasses <= 10){

result =
`🌟 Excellent! You drank ${glasses} glasses today.<br><br>
💧 Well hydrated.<br>
🧠 Better focus and concentration.<br>
⚡ More energy throughout the day.<br>
🌡️ Helps regulate body temperature.<br><br>
✅ You have reached the recommended daily intake.`;

}
else{

result =
`🚰 You drank ${glasses} glasses today.<br><br>
✅ Great hydration.<br>
⚠️ Avoid drinking excessive water in a short time.<br><br>
📌 Recommended daily intake: 8–10 glasses.`;

}

document.getElementById("waterResult").innerHTML =
result;

}

function healthyQuiz() {

const questions = [

["Which is healthier? Apple or Chips", "apple"],
["Which is healthier? Water or Soda", "water"],
["Which is healthier? Banana or Candy", "banana"],
["Which is healthier? Milk or Cola", "milk"],
["Which is healthier? Salad or Burger", "salad"],
["Which is healthier? Orange or Chocolate", "orange"],
["Which is healthier? Nuts or Chips", "nuts"],
["Which is healthier? Juice or Energy Drink", "juice"],
["Which is healthier? Rice or Fries", "rice"],
["Which is healthier? Vegetables or Pizza", "vegetables"],
["Which is healthier? Grapes or Candy", "grapes"],
["Which is healthier? Yogurt or Ice Cream", "yogurt"],
["Which is healthier? Watermelon or Cake", "watermelon"],
["Which is healthier? Egg or Chips", "egg"],
["Which is healthier? Carrot or Chocolate", "carrot"],
["Which is healthier? Apple Juice or Soda", "apple juice"],
["Which is healthier? Chapati or Fries", "chapati"],
["Which is healthier? Fish or Burger", "fish"],
["Which is healthier? Oats or Donut", "oats"],
["Which is healthier? Fruit Salad or Candy", "fruit salad"]

];

let score = 0;

// Shuffle questions
questions.sort(() => Math.random() - 0.5);

// Ask only 10 questions
for(let i = 0; i < 10; i++){

    let answer = prompt(
`Question ${i+1}/10

${questions[i][0]}

Type your answer
or enter SKIP to exit quiz`
    );

    if(answer === null || answer.toLowerCase() === "skip"){

        document.getElementById("healthyQuizResult").innerHTML =
        `🚪 Quiz Exited<br>🏆 Final Score: ${score}/10`;

        return;
    }

    if(answer.toLowerCase() === questions[i][1]){
        score++;
    }

}

// Replace previous quiz score
healthyQuizPoints = score * 2;
localStorage.setItem("healthyQuizPoints", healthyQuizPoints);

// Update overall Healthy score
healthyPoints = healthyActivityPoints + healthyQuizPoints;
localStorage.setItem("healthyPoints", healthyPoints);

showSectionPoints();
updateDashboard();

document.getElementById("healthyQuizResult").innerHTML =
`🏆 Quiz Completed!<br>
✅ Correct Answers: ${score}/10<br>
⭐ Points Earned: ${score * 2}/20`;

}

function fruitBenefits(){

const fruits=[

"🍎 Apple improves digestion.",
"🍊 Orange provides Vitamin C.",
"🍌 Banana gives energy.",
"🍇 Grapes contain antioxidants.",
"🥭 Mango improves immunity.",
"🍍 Pineapple helps digestion.",
"🍉 Watermelon keeps you hydrated.",
"🍓 Strawberry supports heart health.",
"🥝 Kiwi boosts immunity.",
"🍒 Cherry contains antioxidants.",
"🍐 Pear improves digestion.",
"🍑 Peach supports skin health.",
"🍋 Lemon provides Vitamin C.",
"🥥 Coconut gives natural energy.",
"🍈 Melon improves hydration.",
"🫐 Blueberries support brain health.",
"🍏 Green Apple aids digestion.",
"🍅 Tomato contains lycopene.",
"🍇 Black Grapes improve blood flow.",
"🥭 Papaya helps digestion."

];

let random=
Math.floor(Math.random()*fruits.length);

document.getElementById("fruitResult").innerHTML=
fruits[random];

}

function vegetableBenefits(){

const vegetables=[

"🥕 Carrot improves eyesight.",
"🥦 Broccoli supports immunity.",
"🍅 Tomato is rich in antioxidants.",
"🥬 Spinach provides iron.",
"🌽 Corn provides energy.",
"🥒 Cucumber keeps you hydrated.",
"🧅 Onion improves immunity.",
"🧄 Garlic supports heart health.",
"🥔 Potato provides carbohydrates.",
"🍆 Brinjal contains fiber.",
"🥗 Lettuce improves digestion.",
"🌶 Capsicum contains Vitamin C.",
"🥜 Peas provide protein.",
"🥒 Bottle Gourd helps digestion.",
"🥕 Beetroot improves blood circulation.",
"🥬 Cabbage supports gut health.",
"🥦 Cauliflower contains vitamins.",
"🌱 Drumstick improves immunity.",
"🥒 Ridge Gourd aids digestion.",
"🌿 Mint supports digestion."

];

let random=
Math.floor(Math.random()*vegetables.length);

document.getElementById("vegetableResult").innerHTML=
vegetables[random];

}

function smartMealPlanner(){

const plans = [

`🍎 Breakfast
🥛 Milk + 🍌 Banana + 🌾 Oats

🍛 Lunch
🍚 Rice + 🍲 Dal + 🥗 Salad

🥗 Evening Snack
🍎 Apple + 🌰 Nuts

🫓 Dinner
🫓 Chapati + 🥬 Vegetable Curry + 🥛 Curd`,

`🍎 Breakfast
🥪 Vegetable Sandwich + 🥛 Milk

🍛 Lunch
🍋 Lemon Rice + 🥗 Salad

🥗 Evening Snack
🍉 Watermelon

🫓 Dinner
🍲 Vegetable Soup + 🫓 Roti`,

`🍎 Breakfast
🫓 Idli + 🍲 Sambar

🍛 Lunc
🍚 Rice + 🥬 Spinach Curry

🥗 Evening Snack
🍊 Orange + 🌰 Almonds

🫓 Dinner
🫓 Chapati + 🍛 Dal + 🥛 Curd`,

`🍎 Breakfast
🥣 Cornflakes + 🥛 Milk

🍛 Lunch
🍚 Vegetable Pulao + 🥗 Salad

🥗 Evening Snack
🍌 Banana

🫓 Dinner
🫓 Roti + 🥦 Mixed Vegetables`

];

let random =
Math.floor(Math.random() * plans.length);

document.getElementById("plannerResult").innerHTML =
plans[random].replace(/\n/g,"<br>");

}

function foodIdentification(){

const foods=[

{q:"Apple",a:"healthy"},
{q:"Chips",a:"junk"},
{q:"Banana",a:"healthy"},
{q:"Burger",a:"junk"},
{q:"Orange",a:"healthy"},
{q:"Candy",a:"junk"},
{q:"Milk",a:"healthy"},
{q:"Soda",a:"junk"},
{q:"Salad",a:"healthy"},
{q:"Pizza",a:"junk"},
{q:"Grapes",a:"healthy"},
{q:"Chocolate",a:"junk"},
{q:"Carrot",a:"healthy"},
{q:"Fries",a:"junk"},
{q:"Yogurt",a:"healthy"},
{q:"Donut",a:"junk"},
{q:"Egg",a:"healthy"},
{q:"Ice Cream",a:"junk"},
{q:"Oats",a:"healthy"},
{q:"Soft Drink",a:"junk"}

];

let random = foods[Math.floor(Math.random() * foods.length)];

let answer = prompt(
random.q + "\n\nHealthy or Junk?"
);

if(answer == null){
    return;
}

if(answer.toLowerCase() === random.a){

    // Replace previous activity score
    healthyActivityPoints = 10;
    localStorage.setItem("healthyActivityPoints", healthyActivityPoints);

    healthyPoints = healthyActivityPoints + healthyQuizPoints;
    localStorage.setItem("healthyPoints", healthyPoints);

    showSectionPoints();

    document.getElementById("identifyResult").innerHTML =
    "✅ Correct!<br>⭐ Section Score: 10/10";

}else{

    // Reset activity score
    healthyActivityPoints = 0;
    localStorage.setItem("healthyActivityPoints", healthyActivityPoints);

    healthyPoints = healthyActivityPoints + healthyQuizPoints;
    localStorage.setItem("healthyPoints", healthyPoints);

    showSectionPoints();

    document.getElementById("identifyResult").innerHTML =
    "❌ Wrong!<br>⭐ Section Score: 0/10<br>Correct Answer: " + random.a;

}

}


function memoryGame() {

const questions = [

{
items:["🍎 Apple","🥦 Broccoli","💧 Water","🏃 Exercise","😴 Sleep"],
questions:[
["Which fruit was shown?","apple"],
["Which vegetable was shown?","broccoli"],
["Which drink was shown?","water"],
["Which activity was shown?","exercise"],
["Which healthy habit was shown?","sleep"]
]
},

{
items:["🍌 Banana","🥕 Carrot","🥛 Milk","🚴 Cycling","🧘 Yoga"],
questions:[
["Which fruit was shown?","banana"],
["Which vegetable was shown?","carrot"],
["Which drink was shown?","milk"],
["Which activity was shown?","cycling"],
["Which exercise was shown?","yoga"]
]
},

{
items:["🍊 Orange","🌽 Corn","🧃 Juice","🏊 Swimming","🚶 Walking"],
questions:[
["Which fruit was shown?","orange"],
["Which vegetable was shown?","corn"],
["Which drink was shown?","juice"],
["Which activity was shown?","swimming"],
["Which fitness activity was shown?","walking"]
]
},

{
items:["🍇 Grapes","🥒 Cucumber","🥥 Coconut Water","⚽ Football","🤸 Jumping"],
questions:[
["Which fruit was shown?","grapes"],
["Which vegetable was shown?","cucumber"],
["Which drink was shown?","coconut water"],
["Which sport was shown?","football"],
["Which exercise was shown?","jumping"]
]
},

{
items:["🥭 Mango","🍅 Tomato","☕ Milk Tea","🏸 Badminton","💪 Pushups"],
questions:[
["Which fruit was shown?","mango"],
["Which vegetable was shown?","tomato"],
["Which drink was shown?","milk tea"],
["Which sport was shown?","badminton"],
["Which exercise was shown?","pushups"]
]
}

];

let game =
questions[Math.floor(Math.random()*questions.length)];

document.getElementById("memoryResult").innerHTML =
`
<h3>🧠 Memorize These Items</h3>
<p style="font-size:22px;">
${game.items.join(" | ")}
</p>
<p>⏳ 5 Seconds...</p>
`;

setTimeout(function(){

document.getElementById("memoryResult").innerHTML =
"⏰ Time Up!";

setTimeout(function(){
let score = 0;

// Shuffle questions
let randomQuestions = [...game.questions];
randomQuestions.sort(() => Math.random() - 0.5);

// Ask only 2 random questions
for(let i = 0; i < 2; i++){

let userAnswer = prompt(
randomQuestions[i][0]
);

if(
userAnswer &&
userAnswer.toLowerCase() === randomQuestions[i][1].toLowerCase()
){

score++;

alert("✅ Correct!");

}else{

alert(
"❌ Wrong!\n\nCorrect Answer: " +
randomQuestions[i][1]
);

}

}

memoryPoints = score * 15;
localStorage.setItem("memoryPoints", memoryPoints);

showSectionPoints();
document.getElementById("memoryResult").innerHTML =
`🏆 Score: ${score}/2<br>
⭐ Earned: ${score * 15} Points`;

},1000);

},5000);


}
function healthyPlate(){
document.getElementById("plateResult").innerHTML =
"🥗 Vegetables + Fruits + Protein + Grains";
}

function healthyWheel(){

const habits=[

"Drink 8 Glasses of Water",
"Eat a Fruit",
"Walk 2000 Steps",
"Avoid Junk Food",
"Sleep 8 Hours",
"Eat Vegetables",
"Exercise 10 Minutes",
"Do Yoga",
"Eat Nuts",
"Drink Milk",
"Take Healthy Breakfast",
"Stretch for 5 Minutes",
"Eat Salad",
"Practice Meditation",
"Go Cycling",
"Play Outdoor Games",
"Eat Whole Grains",
"Reduce Sugar",
"Take a Healthy Snack",
"Help Family Cook Healthy Food"

];

let random=
Math.floor(Math.random()*habits.length);

document.getElementById("wheelResult").innerHTML=
"🎡 "+habits[random];

}
// =====================
// FITNESS
// =====================

let steps = 0;
let jumps = 0;

function workoutGenerator(){

const workouts=[
"10 Push Ups",
"20 Jumping Jacks",
"15 Squats",
"30 Second Plank",
"20 Lunges",
"10 Burpees",
"30 High Knees",
"15 Mountain Climbers",
"20 Toe Touches",
"15 Sit Ups",
"30 Second Wall Sit",
"20 Arm Circles",
"15 Leg Raises",
"20 Calf Raises",
"10 Tricep Dips",
"15 Crunches",
"20 Side Steps",
"30 Second Jog",
"15 Star Jumps",
"10 Push Ups + 10 Squats"
];

let random=Math.floor(Math.random()*workouts.length);

document.getElementById("workoutResult").innerHTML=
workouts[random];

}

function yogaGuide() {

const poses = [
{
name: "🌳 Tree Pose (Vrikshasana)",
image: "images/tree-pose.jpg",
benefit: "Improves balance and concentration."
},
{
name: "🐍 Cobra Pose (Bhujangasana)",
image: "images/cobra-pose.jpg",
benefit: "Strengthens the back and improves posture."
},
{
name: "👶 Child's Pose (Balasana)",
image: "images/child-pose.jpg",
benefit: "Relaxes the body and reduces stress."
},
{
name: "⚔️ Warrior Pose (Virabhadrasana)",
image: "images/warrior-pose.jpg",
benefit: "Builds strength and stamina."
},
{
name: "🏔️ Mountain Pose (Tadasana)",
image: "images/mountain-pose.jpg",
benefit: "Improves posture and body awareness."
},
{
name: "🐕 Downward Dog",
image: "images/downward-dog.jpg",
benefit: "Stretches the whole body."
},
{
name: "🦋 Butterfly Pose",
image: "images/butterfly-pose.jpg",
benefit: "Improves flexibility and relaxation."
},
{
name: "🌉 Bridge Pose",
image: "images/bridge-pose.jpg",
benefit: "Strengthens the back and legs."
},
{
name: "☀️ Surya Namaskar",
image: "images/surya-namaskar.jpg",
benefit: "Provides a complete body workout."
},
{
name: "🪷 Lotus Pose (Padmasana)",
image: "images/lotus-pose.jpg",
benefit: "Improves meditation and concentration."
}
];

let yoga = poses[Math.floor(Math.random() * poses.length)];

document.getElementById("yogaResult").innerHTML = `
<h4>${yoga.name}</h4>
<img src="${yoga.image}" width="180" style="border-radius:10px;">
<p><b>Benefit:</b> ${yoga.benefit}</p>
`;
}

function meditationGuide(){

const tips=[
"Breathe deeply for 2 minutes.",
"Close your eyes and relax.",
"Focus on your breathing.",
"Sit comfortably.",
"Listen to calming sounds.",
"Practice gratitude.",
"Think positive thoughts.",
"Relax your shoulders.",
"Take slow breaths.",
"Clear your mind."
];

let random=Math.floor(Math.random()*tips.length);

document.getElementById("meditationResult").innerHTML=
tips[random];

}

function fitnessChallenge() {

const challenges = [
{
task: "🏃 Run for 10 Minutes",
image: "images/running.jpg"
},
{
task: "💪 Do 20 Push-ups",
image: "images/pushups.jpg"
},
{
task: "🧘 Practice Yoga for 15 Minutes",
image: "images/yoga.jpg"
},
{
task: "🚶 Walk 5000 Steps",
image: "images/walking.jpg"
},
{
task: "🤸 Do 25 Jumping Jacks",
image: "images/jumping-jacks.jpg"
},
{
task: "🚴 Cycle for 15 Minutes",
image: "images/cycling.jpg"
},
{
task: "🏋️ Perform 15 Squats",
image: "images/squats.jpg"
},
{
task: "💧 Drink 8 Glasses of Water",
image: "images/water.jpg"
},
{
task: "😴 Sleep for 8 Hours",
image: "images/sleep.jpg"
},
{
task: "🥗 Eat a Healthy Meal Today",
image: "images/healthy-meal.jpg"
}
];

let challenge = challenges[Math.floor(Math.random() * challenges.length)];

document.getElementById("challengeResult").innerHTML = `
<h4>${challenge.task}</h4>
<img src="${challenge.image}" width="180" style="border-radius:10px;">
`;
}

function weightLossEstimator() {

let steps =
document.getElementById("stepsWalked").value;

if (!steps) {
document.getElementById("weightLossResult").innerHTML =
"Please enter steps walked.";
return;
}

let calories = (steps * 0.04).toFixed(1);
let weightLoss = (calories / 7700).toFixed(4);

document.getElementById("weightLossResult").innerHTML =
`👣 Steps: ${steps}<br>
🔥 Calories Burned: ${calories} kcal<br>
⚖️ Estimated Weight Loss: ${weightLoss} kg`;
}
function calculateBMI() {
    let height = document.getElementById("height").value / 100;
    let weight = document.getElementById("weight").value;

    if (!height || !weight) {
        document.getElementById("bmiResult").innerHTML =
            "Please enter height and weight.";
        return;
    }

    let bmi = (weight / (height * height)).toFixed(1);

    let status = "";
    let advice = "";

    if (bmi < 18.5) {
        status = "Underweight";
        advice = "🥛 Increase protein-rich foods, eat balanced meals, and maintain a healthy diet.";
    } 
    else if (bmi < 25) {
        status = "Normal Weight";
        advice = "✅ Keep up your healthy eating habits and regular exercise.";
    } 
    else if (bmi < 30) {
        status = "Overweight";
        advice = "🏃 Exercise regularly, reduce junk food, and drink plenty of water.";
    } 
    else {
        status = "Obese";
        advice = "⚠️ Follow a healthy diet, stay physically active, and seek medical advice if needed.";
    }

    document.getElementById("bmiResult").innerHTML =
        `BMI: ${bmi}<br>
         Category: <b>${status}</b><br>
         Precaution: ${advice}`;
}

function healthyHabitsChecker() {

let score = 0;

let water = prompt("💧 Do you drink at least 8 glasses of water daily? (yes/no)");
if(water.toLowerCase() === "yes") score += 2;

let exercise = prompt("🏃 Do you exercise for at least 30 minutes daily? (yes/no)");
if(exercise.toLowerCase() === "yes") score += 2;

let healthyFood = prompt("🍎 Do you eat fruits and vegetables every day? (yes/no)");
if(healthyFood.toLowerCase() === "yes") score += 2;

let sleep = prompt("😴 Do you sleep 7-8 hours daily? (yes/no)");
if(sleep.toLowerCase() === "yes") score += 2;

let junkFood = prompt("🍔 Do you avoid junk food most of the time? (yes/no)");
if(junkFood.toLowerCase() === "yes") score += 2;

let result = "";

if(score >= 8){
result = "🌟 Health Score: " + score + "/10<br>Excellent! Keep maintaining your healthy lifestyle. 💪";
}
else if(score >= 5){
result = "😊 Health Score: " + score + "/10<br>Good! Try improving a few habits.";
}
else{
result = "⚠️ Health Score: " + score + "/10<br>Focus on healthy food, exercise, water intake and proper sleep.";
}

document.getElementById("healthResult").innerHTML = result;
}

function fitnessSchedule(){

document.getElementById("scheduleResult").innerHTML=
"Morning Walk → Exercise → Stretching";

}

function stretchingGuide(){

document.getElementById("stretchResult").innerHTML=
"Stretch arms, legs and back for 5 minutes.";

}

function fitnessReward(){

document.getElementById("rewardResult").innerHTML=
"🏆 Fitness Star Badge";

}

function fitnessGame(){

let score=Math.floor(Math.random()*50);

document.getElementById("fitnessGameResult").innerHTML=
"Score: "+score;

}

function jumpCounter(){

jumps++;

document.getElementById("jumpResult").innerHTML=
jumps+" Jumps";

}

function habitPuzzle(){

const puzzles = [

{q:"Healthy or Unhealthy? Exercise Daily",a:"healthy"},
{q:"Healthy or Unhealthy? Drink Water",a:"healthy"},
{q:"Healthy or Unhealthy? Skip Breakfast",a:"unhealthy"},
{q:"Healthy or Unhealthy? Eat Fruits",a:"healthy"},
{q:"Healthy or Unhealthy? Sleep 8 Hours",a:"healthy"},
{q:"Healthy or Unhealthy? Eat Too Much Junk Food",a:"unhealthy"},
{q:"Healthy or Unhealthy? Go for a Walk",a:"healthy"},
{q:"Healthy or Unhealthy? Drink Soft Drinks Every Day",a:"unhealthy"},
{q:"Healthy or Unhealthy? Do Yoga",a:"healthy"},
{q:"Healthy or Unhealthy? Stay Up All Night",a:"unhealthy"}

];

let random = puzzles[Math.floor(Math.random() * puzzles.length)];

let answer = prompt(random.q);

if(answer == null){
    return;
}

answer = answer.toLowerCase().trim();

if(answer === random.a){

    // Replace previous Stay Fit score
    stayFitPoints = 10;
    localStorage.setItem("stayFitPoints", stayFitPoints);

    showSectionPoints();

    document.getElementById("habitResult").innerHTML =
    "✅ Correct!<br>⭐ Section Score: 10/10";

}else{

    // Reset score if wrong
    stayFitPoints = 0;
    localStorage.setItem("stayFitPoints", stayFitPoints);

    showSectionPoints();

    document.getElementById("habitResult").innerHTML =
    "❌ Wrong!<br>⭐ Section Score: 0/10<br>Correct Answer: " + random.a;

}

}

function activityTracker(){

document.getElementById("activityResult").innerHTML=
"Today's Activity Completed";

}

function fitnessCertificate(){

document.getElementById("certificateResult").innerHTML=
"📜 Fitness Certificate Generated";

}

function fitnessLeaderboard(){

document.getElementById("leaderboardResult").innerHTML=
"🥇 You - 100 Points";

}
// =====================
// GAMES PAGE
// =====================

function spinWheel(){

const rewards = [

"🏅 Food Saver Badge",
"🥗 Healthy Hero Badge",
"🏃 Fitness Star Badge",
"⭐ 10 Points",
"⭐ 20 Points",
"⭐ 30 Points",
"🎉 Bonus Reward",
"🏆 Awareness Champion"

];

document.getElementById("spinResult").innerHTML =
"🎡 Spinning...<br>⏳ Please Wait";

setTimeout(function(){

const random = Math.floor(Math.random() * rewards.length);
let reward = rewards[random];

// Reset only the Spin Wheel score
spinWheelPoints = 0;

if(reward === "⭐ 10 Points"){
    spinWheelPoints = 10;
}
else if(reward === "⭐ 20 Points"){
    spinWheelPoints = 20;
}
else if(reward === "⭐ 30 Points"){
    spinWheelPoints = 30;
}

localStorage.setItem("spinWheelPoints", spinWheelPoints);

// Update the Games total using the latest spin
gamePoints = spinWheelPoints;
localStorage.setItem("gamePoints", gamePoints);

showSectionPoints();

document.getElementById("spinResult").innerHTML =
`
🎁 Surprise Reward!<br><br>
${reward}<br><br>
🏆 Total Awareness Points: ${getTotalAwarenessPoints()}/180<br><br>
💡 Healthy Tip:<br>
Drink more water and stay active!
`;

},2000);

}
function puzzleGame(){

const puzzles=[

{
q:"Which is healthier? Apple or Chips",
a:"apple"
},

{
q:"Which bin should plastic go to?compost or recycle",
a:"recycle"
},

{
q:"Which is healthier? Water or Soda",
a:"water"
},

{
q:"Which activity improves fitness?sleeping or exercise",
a:"exercise"
},

{
q:"Should food be wasted?yes or no",
a:"no"
}

];

let random =
Math.floor(Math.random()*puzzles.length);

let answer =
prompt(puzzles[random].q);

if(answer &&
answer.toLowerCase()===puzzles[random].a){

    puzzlePoints = 10;   // Replace previous score
    localStorage.setItem("puzzlePoints", puzzlePoints);
    showSectionPoints();

    document.getElementById("puzzleResult").innerHTML =
    "✅ Correct! +10 Points";

}else{

    puzzlePoints = 0;    // Reset if wrong
    localStorage.setItem("puzzlePoints", puzzlePoints);
    showSectionPoints();

    document.getElementById("puzzleResult").innerHTML =
    "❌ Answer: " + puzzles[random].a;

}

}
function showBadge(){

document.getElementById("badgeResult").innerHTML =
getBadge();

}
function showLeaderboard(){

document.getElementById("leaderboardResult").innerHTML =

"🥇 You : " +
awarenessPoints +
" Points";

}
function getBadge(){

if(awarenessPoints >= 500){

return "🏆 Awareness Champion";

}

else if(awarenessPoints >= 300){

return "🏅 Gold Badge";

}

else if(awarenessPoints >= 150){

return "🥈 Silver Badge";

}

else{

return "🥉 Bronze Badge";

}

}
function updateDashboard(){

let points =
parseInt(localStorage.getItem(
"awarenessPoints"
)) || 0;

let badges = getBadge();

if(document.getElementById("homePoints")){

document.getElementById("homePoints").innerHTML =
points;

}

if(document.getElementById("homeBadges")){

document.getElementById("homeBadges").innerHTML =
badges;

}

if(document.getElementById("homeProgress")){

document.getElementById("homeProgress").innerHTML =
Math.min(points,100)+"%";

}

}

window.onload = function(){

    updateDashboard();

    if(document.getElementById("grandTotal")){
        showSectionPoints();
    }

};
// =====================
// HOME PAGE FUNCTIONS
// =====================

function dailyChallenge(){

const challenges=[

"Do not waste food today.",
"Drink 8 glasses of water.",
"Walk 1000 steps.",
"Eat one fruit today.",
"Help reduce food waste.",
"Exercise for 15 minutes.",
"Share food with someone.",
"Try a healthy meal.",
"Do 20 jumping jacks.",
"Avoid junk food today."

];

let random=
Math.floor(Math.random()*challenges.length);

document.getElementById("dailyChallengeResult").innerHTML=
challenges[random];

}

function motivationQuote(){

const quotes=[

"Small habits create big results.",
"Every healthy choice matters.",
"Save food, save the future.",
"Fitness is a journey, not a destination.",
"Healthy eating builds a healthy life.",
"One step today, stronger tomorrow.",
"Awareness creates positive change.",
"Stay active, stay happy.",
"Every meal is a chance to be healthy.",
"Your health is your greatest wealth."

];

let random=
Math.floor(Math.random()*quotes.length);

document.getElementById("motivationResult").innerHTML=
quotes[random];

}

function weeklyCompetition(){

document.getElementById("competitionResult").innerHTML=
"🏆 Current Rank: Awareness Learner<br>⭐ Points: "+
awarenessPoints;

}
function wordScramble(){

const words = [
"FOOD",
"HEALTH",
"FITNESS",
"NUTRITION",
"EXERCISE"
];

let random =
Math.floor(Math.random()*words.length);

let word = words[random];

let scrambled =
word.split('').sort(() => 0.5 - Math.random()).join('');

let answer = prompt(
"Unscramble this word:\n\n" +
scrambled
);

if(
answer &&
answer.toUpperCase() === word
){

    scramblePoints = 20;   // Replace previous score
    localStorage.setItem("scramblePoints", scramblePoints);
    showSectionPoints();

    document.getElementById("scrambleResult").innerHTML =
    "✅ Correct! +20 Points";

}else{

    scramblePoints = 0;    // Reset if wrong
    localStorage.setItem("scramblePoints", scramblePoints);
    showSectionPoints();

    document.getElementById("scrambleResult").innerHTML =
    "❌ Wrong!<br>✅ Correct Answer: " + word;

}

}
function trueFalse(){

    const questions = [

        {q:"Food waste harms nature.",a:"true"},
        {q:"Exercise is unhealthy.",a:"false"},
        {q:"Water is important for health.",a:"true"},
        {q:"Vegetables are junk food.",a:"false"},
        {q:"Walking improves fitness.",a:"true"}

    ];

    let random = Math.floor(Math.random() * questions.length);

    let answer = prompt(
        questions[random].q +
        "\n\nEnter: True or False"
    );

    if(answer && answer.toLowerCase() === questions[random].a){

        trueFalsePoints = 10;   // Replace previous score
        localStorage.setItem("trueFalsePoints", trueFalsePoints);

        showSectionPoints();

        document.getElementById("trueFalseResult").innerHTML =
        "✅ Correct! +10 Points";

    }else{

        trueFalsePoints = 0;    // Reset if wrong
        localStorage.setItem("trueFalsePoints", trueFalsePoints);

        showSectionPoints();

        document.getElementById("trueFalseResult").innerHTML =
        "❌ Wrong!<br>✅ Correct Answer: " + questions[random].a;

    }

}
function guessFood(){

const foods = [

{
clue:" An apple a day keeps the doctor away.\n\nWho am I?",
answer:"apple"
},

{
clue:" I am yellow and monkeys love me.\n\nWho am I?",
answer:"banana"
},

{
clue:" I help improve eyesight and grow underground.\n\nWho am I?",
answer:"carrot"
},

{
clue:" I am orange in color and rich in Vitamin C.\n\nWho am I?",
answer:"orange"
},

{
clue:" I look like a small green tree.\n\nWho am I?",
answer:"broccoli"
},

{
clue:" I grow in bunches and can be purple or green.\n\nWho am I?",
answer:"grapes"
},

{
clue:" I am a juicy summer fruit with lots of water.\n\nWho am I?",
answer:"watermelon"
},

{
clue:" I am known as the king of fruits.\n\nWho am I?",
answer:"mango"
},

{
clue:" I help build strong bones and teeth.\n\nWho am I?",
answer:"milk"
},

{
clue:" I am rich in protein and come from hens.\n\nWho am I?",
answer:"egg"
}

];

let random =
Math.floor(Math.random() * foods.length);

let userAnswer =
prompt(foods[random].clue);

if(
userAnswer &&
userAnswer.toLowerCase() === foods[random].answer
){

    guessFoodPoints = 20;   // Replace previous score
    localStorage.setItem("guessFoodPoints", guessFoodPoints);

    showSectionPoints();

    document.getElementById("guessFoodResult").innerHTML =
    "✅ Correct! +20 Points";

}else{

    guessFoodPoints = 0;    // Reset if wrong
    localStorage.setItem("guessFoodPoints", guessFoodPoints);

    showSectionPoints();

    document.getElementById("guessFoodResult").innerHTML =
    "❌ Wrong!<br>✅ Correct Answer: " +
    foods[random].answer;

}

}

function showProgressTracker(){

let badge = "";

if(awarenessPoints >= 100){

badge = "🏅 Gold Badge";

}
else if(awarenessPoints >= 50){

badge = "🥈 Silver Badge";

}
else{

badge = "🥉 Bronze Badge";

}

let completion =
Math.min(100, awarenessPoints);

document.getElementById(
"progressTrackerResult"
).innerHTML =

"⭐ Total Points: " +
awarenessPoints +

"<br><br>" +

"🏅 Current Badge: " +
badge +

"<br><br>" +

"📊 Completion: " +
completion +
"%";

}
function calculateWaste() {

    let plates = document.getElementById("foodAmount").value;

    if (plates === "" || plates <= 0) {
        document.getElementById("wasteResult").innerHTML =
        "Please enter the number of plates wasted.";
        return;
    }

    let calories = plates * 600;
    let water = plates * 150;

    document.getElementById("wasteResult").innerHTML =
    `⚠️ You wasted ${plates} plates of food.<br>
    🔥 Calories Lost: ${calories} kcal<br>
    💧 Water Wasted: ${water} liters<br>
    🌾 Farmers worked hard to grow this food.<br>
    ❤️ This food could have helped someone in need.<br><br>
    ✅ Think Before You Throw. Every Plate Matters!`;
}
function showPoster() {

const posters = [

{
image:"images/poster1.jpg",
text:"🍽 Save Food, Save Future!"
},

{
image:"images/poster2.jpg",
text:"🌾 Every Grain Matters."
},

{
image:"images/poster3.jpg",
text:"❤️ Stop Food Waste, Feed the Hungry."
},

{
image:"images/poster4.jpg",
text:"🌍 Save Food, Protect Our Planet."
},

{
image:"images/poster5.jpg",
text:"🍚 Take Only What You Need."
}

];

const random = posters[Math.floor(Math.random() * posters.length)];

document.getElementById("posterImage").src = random.image;
document.getElementById("posterImage").style.display = "block";

document.getElementById("posterText").innerHTML = random.text;

}
function foodChallenge() {

const challenges = [

"🥗 Finish all the food on your plate today.",

"🍽 Take only the amount of food you can eat.",

"🥡 Save leftover food and reuse it creatively.",

"💧 Avoid wasting food and the water used to produce it.",

"❤️ Share extra food with someone in need.",

"🌾 Respect farmers by not wasting a single grain of food.",

"🍎 Eat healthy leftovers instead of throwing them away.",

"♻ Store food properly to reduce spoilage.",

"🏆 Challenge your family to a zero-food-waste day.",

"🌍 Save food today and help save the planet."
];

const random =
challenges[Math.floor(Math.random() * challenges.length)];

document.getElementById("challengeResult").innerHTML =
random;
}
function mealPlanner() {

const meals = [

{
text:"🫓 Roti + 🍛 Dal + 🥗 Salad",
image:"images/rotidal.jpg"
},

{
text:"🍚 Rice + 🍛 Sambar + 🥒 Cucumber Salad",
image:"images/ricesambar.jpg"
},

{
text:"🥣 Oats + 🍎 Fruits + 🥛 Milk",
image:"images/oatsmeal.jpg"
},

{
text:"🫓 Chapati + 🥬 Vegetable Curry",
image:"images/chapaticurry.jpg"
},

{
text:"🍋 Lemon Rice + 🥗 Salad",
image:"images/lemonrice.jpg"
}

];

const random = meals[Math.floor(Math.random() * meals.length)];

document.getElementById("mealResult").innerHTML = random.text;

const img = document.getElementById("mealImage");
img.src = random.image;
img.style.display = "block";
}
const tips = [

"🌾 Every grain of food saved is a step towards a better future.",

"❤️ Food is precious. Respect it, save it, share it.",

"🌍 Small actions today create a healthier planet tomorrow.",

"🍎 Your health is your greatest wealth.",

"🏆 Great achievements start with small daily habits.",

"🌱 Healthy habits today become lifelong achievements tomorrow.",

"✨ Save Food • Eat Healthy • Stay Fit • Live Better."

];
const day = new Date().getDate();

const dailyTipElement =
document.getElementById("dailyTip");

if(dailyTipElement){

dailyTipElement.innerHTML =
tips[(day - 1) % tips.length];

}

function foodCoinGame(){

const questions = [

{
q:`🥗 Healthy Food = +2 Points
🍔 Junk Food = -1 Point

🍎 Apple 🍔 Burger 🥛 Milk 🍟 Fries 🥗 Salad

What is the final score?`,
a:"4"
},

{
q:`🥗 Healthy Food = +2 Points
🍔 Junk Food = -1 Point

🍌 Banana 🍕 Pizza 🍊 Orange 🍫 Chocolate

What is the final score?`,
a:"2"
},

{
q:`🥗 Healthy Food = +2 Points
🍔 Junk Food = -1 Point

🥦 Broccoli 🥗 Salad 🍔 Burger 🍟 Fries 🍩 Donut

What is the final score?`,
a:"1"
},

{
q:`🥗 Healthy Food = +2 Points
🍔 Junk Food = -1 Point

🥛 Milk 🍎 Apple 🍌 Banana 🍊 Orange

What is the final score?`,
a:"8"
},

{
q:`🥗 Healthy Food = +2 Points
🍔 Junk Food = -1 Point

🍕 Pizza 🍔 Burger 🍟 Fries 🍫 Chocolate

What is the final score?`,
a:"-4"
},

{
q:`🥗 Healthy Food = +2 Points
🍔 Junk Food = -1 Point

🥕 Carrot 🥛 Milk 🍩 Donut 🍔 Burger 🍎 Apple

What is the final score?`,
a:"4"
},

{
q:`🥗 Healthy Food = +2 Points
🍔 Junk Food = -1 Point

🍉 Watermelon 🥗 Salad 🍊 Orange 🍟 Fries

What is the final score?`,
a:"5"
},

{
q:`🥗 Healthy Food = +2 Points
🍔 Junk Food = -1 Point

🥦 Broccoli 🍎 Apple 🍌 Banana 🍕 Pizza 🍫 Chocolate

What is the final score?`,
a:"4"
},

{
q:`🥗 Healthy Food = +2 Points
🍔 Junk Food = -1 Point

🥛 Milk 🥕 Carrot 🍊 Orange 🥗 Salad 🍔 Burger

What is the final score?`,
a:"7"
},

{
q:`🥗 Healthy Food = +2 Points
🍔 Junk Food = -1 Point

🍎 Apple 🍌 Banana 🥗 Salad 🥛 Milk 🍊 Orange

What is the final score?`,
a:"10"
}

];

// Pick one random question
let randomIndex = Math.floor(Math.random() * questions.length);
let question = questions[randomIndex];

// Show question
let answer = prompt(question.q);

if(answer === null){

    document.getElementById("foodCoinResult").innerHTML =
    "🚪 Game Exited";
    return;

}

// Remove extra spaces
answer = answer.trim();

if(answer === question.a){

    // Replace previous score
    foodCoinPoints = 10;
    localStorage.setItem("foodCoinPoints", foodCoinPoints);

    showSectionPoints();

    document.getElementById("foodCoinResult").innerHTML =
    "✅ Correct! +10 Points";

}else{

    // Reset score if wrong
    foodCoinPoints = 0;
    localStorage.setItem("foodCoinPoints", foodCoinPoints);

    showSectionPoints();

    document.getElementById("foodCoinResult").innerHTML =
    "❌ Wrong!<br>✅ Correct Score: " + question.a;

}

}
// =========================
// Auto Loading Screen (2.5s)
// =========================

window.addEventListener("load", () => {

    const loader = document.getElementById("welcome-screen");

    // Wait 2.5 seconds
    setTimeout(() => {

        loader.classList.add("hideWelcome");

        // Remove it completely after fade animation
        setTimeout(() => {
            loader.style.display = "none";
        }, 1000);

    }, 2500);

});
function showSectionPoints(){

    if(document.getElementById("saveFoodTotal")){
        document.getElementById("saveFoodTotal").innerHTML = saveFoodPoints;
    }

    if(document.getElementById("healthyTotal")){
        document.getElementById("healthyTotal").innerHTML = healthyPoints;
    }

    if(document.getElementById("stayFitTotal")){
        document.getElementById("stayFitTotal").innerHTML = stayFitPoints;
    }

    let gamesTotal =
        memoryPoints +
        spinWheelPoints +
        puzzlePoints +
        scramblePoints +
        trueFalsePoints +
        guessFoodPoints +
        foodCoinPoints;

    if(document.getElementById("gamesTotal")){
        document.getElementById("gamesTotal").innerHTML = gamesTotal;
    }

    let total =
        saveFoodPoints +
        healthyPoints +
        stayFitPoints +
        gamesTotal;

    if(document.getElementById("grandTotal")){
        document.getElementById("grandTotal").innerHTML =
        total + "/200";
    }
    const badge = document.getElementById("badgeName");
if (badge) {
    badge.innerHTML = getAwarenessBadge(total);
}

const certificateStatus = document.getElementById("certificateStatus");
if (certificateStatus) {
    certificateStatus.innerHTML =
        total >= 150 ? "✅ Unlocked" : "🔒 Locked";
}

const certificateBtn = document.getElementById("certificateBtn");
if (certificateBtn) {
    certificateBtn.style.display =
        total >= 150 ? "inline-block" : "none";
}

}
function getAwarenessBadge(total){

    if(total >= 180)
        return "👑 Awareness Legend";

    else if(total >= 150)
        return "🏆 Awareness Champion";

    else if(total >= 100)
        return "🥇 Awareness Hero";

    else if(total >= 50)
        return "🥈 Awareness Learner";

    else
        return "🥉 Beginner";

}
