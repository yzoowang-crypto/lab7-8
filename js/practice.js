// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}


// Task 1: Variables
const studentName = "Yuzhe";
const city = "Toronto";
let visits = 0;
visits = visits + 1;
show(`Hello, ${studentName} from ${city}. Visits: ${visits}.`);


// Task 2: Function and if (ticketLabel)
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  }
  return "Senior";
}
show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);


// Task 3: Array of places
const places = ["Toronto", "Mississauga", "Oakville", "Brampton", "Hamilton"];
show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);
for (const place of places) {
  show(place);
}


// Task 4: Array of objects
const menuItems = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Tea", category: "Drinks", price: 2 },
  { title: "Muffin", category: "Snacks", price: 3 },
  { title: "Sandwich", category: "Meals", price: 7 }
];
for (const item of menuItems) {
  show(`${item.title}: $${item.price}`);
}


// Task 5: Function with a loop (totalPrice)
function totalPrice(items) {
  let total = 0;
  for (const item of items) {
    total = total + item.price;
  }
  return total;
}
show(`Total price: $${totalPrice(menuItems)}`);
