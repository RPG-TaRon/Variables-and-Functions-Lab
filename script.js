// Task 1

function formatFullName(firstName, lastName) {
  if (firstName === "") {
    alert("Invalid name input.");
    return;
  }

  if (lastName === "") {
    alert("Invalid name input.");
    return;
  }

  fName = firstName.charAt(0).toUpperCase() + firstName.slice(1);

  lName = lastName.charAt(0).toUpperCase() + lastName.slice(1);

  return lastName + ", " + firstName;
}
const name1 = "Tater Tot";
console.log(formatFullName("Tater", "Tot"));

//Task 2 and Task 4

function calculateTotalCost(price, quantity, taxRate, discount) {
  if (
    isNaN(price) ||
    isNaN(quantity) ||
    isNaN(taxRate) ||
    price <= 0 ||
    quantity <= 0 ||
    taxRate <= 0
  ) {
    return "Invalid input.";
  }

  let subtotal = price * quantity;

  if (discount !== undefined) {
    if (isNaN(discount) || discount < 0) {
      return "Invalid input.";
    }
    subtotal = subtotal - discount;
  }

  let totalCost = subtotal * (1 + taxRate);

  return totalCost;
}
console.log(calculateTotalCost(10, 5, 0.06, 8));

//Task 3

function checkEligibility(age, isEmployed) {
    if (age > 18 && isEmployed === true) 
        {
        return "Eligible"
    }
    if (age > 18 && isEmployed === false) {
        return "conditionally eligible"
    }
    if (age < 18) {
        return "Not eligible"
    }
}
console.log(checkEligibility(25, true))