// Random number generator
function random(number) {
  return Math.floor(Math.random() * (number + 1));
}

// DOM Elements
const screenText = document.getElementById("field");
const lenButton = document.getElementById("len");
const resultButton = document.getElementById("result");
const refreshButton = document.getElementById("refresh");
const screen = document.getElementById("screen");
const count1Display = document.getElementById("count1");
const count2Display = document.getElementById("count2");
const total1Display = document.getElementById("total1");
const total2Display = document.getElementById("total2");

// State variables
let nameLength = 0;
let arr = []; // First table selections (columns)
let brr = []; // Second table selections (rows)

// Apply random background color with smooth transition
function applyRandomBackground() {
  const randomColor = `rgb(${random(255)}, ${random(255)}, ${random(255)})`;
  document.body.style.backgroundColor = randomColor;
}

// Update counter display
function updateCounter(count, total, displayElement) {
  displayElement.textContent = count;
}

// Length button event listener
lenButton.addEventListener("click", (e) => {
  const inputValue = screenText.value;
  nameLength = Number(inputValue);

  if (!nameLength || nameLength < 1 || nameLength > 26) {
    alert("Please enter a valid name length between 1 and 26!");
    return;
  }

  // Disable the input field after entering length
  screenText.disabled = true;
  lenButton.disabled = true;
  lenButton.style.opacity = "0.6";
  lenButton.style.cursor = "not-allowed";

  // Set the total counters
  total1Display.textContent = nameLength;
  total2Display.textContent = nameLength;

  applyRandomBackground();
});

// First table buttons (part1) - These are COLUMN selectors
const firstTableButtons = document.getElementsByClassName("part1");

for (let button of firstTableButtons) {
  button.addEventListener("click", (e) => {
    // Check if name length is set
    if (nameLength === 0) {
      alert("Please enter the name length first!");
      return;
    }

    // Check if we've already selected the required number of columns
    if (arr.length >= nameLength) {
      alert(`You can only select ${nameLength} columns (one for each letter)!`);
      return;
    }

    const buttonText = e.target.innerText;
    arr.push(buttonText);

    // Update counter
    updateCounter(arr.length, nameLength, count1Display);

    applyRandomBackground();

    // Visual feedback with color change
    e.target.classList.add("clicked");
    setTimeout(() => {
      e.target.classList.remove("clicked");
    }, 300);

    // Disable all buttons if we've reached the limit
    if (arr.length >= nameLength) {
      for (let btn of firstTableButtons) {
        btn.disabled = true;
        btn.style.opacity = "0.5";
      }
    }
  });
}

// Second table buttons (part2) - These are ROW selectors
const secondTableButtons = document.getElementsByClassName("part2");

for (let button of secondTableButtons) {
  button.addEventListener("click", (e) => {
    // Check if name length is set
    if (nameLength === 0) {
      alert("Please enter the name length first!");
      return;
    }

    // Check if we've already selected the required number of columns
    if (brr.length >= nameLength) {
      alert(`You can only select ${nameLength} columns (one for each letter)!`);
      return;
    }

    const buttonText = e.target.innerText;
    brr.push(buttonText);

    // Update counter
    updateCounter(brr.length, nameLength, count2Display);

    applyRandomBackground();

    // Visual feedback with color change
    e.target.classList.add("clicked");
    setTimeout(() => {
      e.target.classList.remove("clicked");
    }, 300);

    // Disable all buttons if we've reached the limit
    if (brr.length >= nameLength) {
      for (let btn of secondTableButtons) {
        btn.disabled = true;
        btn.style.opacity = "0.5";
      }
    }
  });
}

// Letter arrays - EXACT SAME AS YOUR ORIGINAL
const arrs = [
  ["A", "B", "C", "D", "E"],
  ["F", "G", "H", "I", "J"],
  ["K", "L", "M", "N", "O"],
  ["P", "Q", "R", "S", "T"],
  ["U", "V", "W", "X", "Y"],
  ["Z"],
];

// Result button event listener - YOUR EXACT ORIGINAL LOGIC
resultButton.addEventListener("click", (e) => {
  // Validation
  if (nameLength === 0) {
    alert("Please enter the name length first!");
    return;
  }

  if (arr.length !== nameLength || brr.length !== nameLength) {
    alert("Sorry, You made a mistake. Refresh and click properly!");
    return;
  }

  // YOUR EXACT ORIGINAL ALGORITHM: arrs[brr[i]][arr[i]]
  let strArr = [];
  let str = "";

  for (let i = 0; i < nameLength; i++) {
    // brr = row index (from second table)
    // arr = column index (from first table)
    strArr.push(arrs[brr[i]][arr[i]]);
  }

  str = strArr.join("");

  // Display result
  screen.textContent = str;

  applyRandomBackground();
});

// Refresh button event listener
refreshButton.addEventListener("click", (e) => {
  location.reload();
});

// Add loading animation on page load
window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  setTimeout(() => {
    document.body.style.opacity = "1";
    document.body.style.transition = "opacity 0.5s ease";
  }, 100);
});
