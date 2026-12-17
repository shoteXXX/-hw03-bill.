const billText = "87"
const friends = 4;
const wallet = 25;

// ტექსტის რიცხვად გარდაქმნა
const bill = Number(billText);

// ნაშთისა და თითოეულის წილის გამოთვლა
const leftover = bill % friends;
const division = (bill - leftover) / friends;

console.log("ანგარიში:", bill);
console.log("მეგობრების რაოდენობა:", friends);
console.log("თითოეული მეგობრის წილი:", division);
console.log("დარჩენილი თანხა:", leftover);


//მეგობრის რაოდენობა ლუწია თუ კენტი? გამოთვლის ფუნქცია
console.log("მეგობრების რაოდენობა კენტია ?", friends % 2 === 1);
console.log("მეგობრების რაოდენობა ლუწია ?", friends % 2 === 0);

// ორი პირობის შემოწმება &&
console.log(
  "საფულეში საკმარისი თანხაა და ანგარიში 0-ზე მეტია:",
  wallet >= bill && bill > 0
);

// Number("ten")
console.log('Number("ten"):', Number("ten"));