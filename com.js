const {
  getAcronym,
  extractNumbers,
  getUniqueColors,
  getTotalAmount,
  cleanMessage,
  getElectronicsProducts,
  formatUserProfiles,
  filterAndSum,
  addTenToOddNumbers,
  getTeamRoster,
  getAverageHighScores,
  formatWords,
  adjustInventory,
  getWordsWithLength,
  getDiscountedPrices,
  formatAddresses,
  getActiveIds,
  getUsernames,
  toCamelCase,
  getLongNames,
  calculateDividedSum,
} = require("./common.cjs");

const products39 = [
  { name: "Laptop", tags: "electronics,computers" },
  { name: "Desk", tags: "furniture,office" },
  { name: "Monitor", tags: "electronics,displays" },
];
const a = getElectronicsProducts(products39);

console.log(a);

const usernames40 = ["Ali1991", "Gulsara2000", "Mirjon1985"];
const b = formatUserProfiles(usernames40);
console.log(b);

const items41 = [{ value: 10 }, { value: 20 }, { value: 30 }];
const c = filterAndSum(items41);
console.log(c);

const data42 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const d = addTenToOddNumbers(data42);
console.log(d);

const teams43 = [
  { name: "TeamA", members: ["Ali", "Gulsara"] },
  { name: "TeamB", members: ["Mirjon", "Oksana", "Rustam"] },
];
const e = getTeamRoster(teams43);
console.log(e);

const scores45 = [85, 92, 78, 95, 88, 76, 90, 87];
const f = getAverageHighScores(scores45);
console.log(f);

const data46 = ["apple", "BANANA", "ChErRy", "date"];
const g = formatWords(data46);
console.log(g);

const inventory47 = [
  { sku: "ITEM-001", qty: 50 },
  { sku: "ITEM-005", qty: 30 },
  { sku: "ITEM-010", qty: 20 },
];
const h = adjustInventory(inventory47);
console.log(h);

const names48 = ["Alice", "Bob", "Charlie", "David", "Eve"];
const j = getLongNames(names48);
console.log(j);

const text49 = "The quick brown fox, jumps over. the lazy dog!";
const k = getWordsWithLength(text49);
console.log(k);

const products50 = [
  { name: "Laptop", price: 999, discount: 10 },
  { name: "Mouse", price: 25, discount: 20 },
  { name: "Monitor", price: 400, discount: 5 },
  { name: "Keyboard", price: 150, discount: 30 },
];
const l = getDiscountedPrices(products50);
console.log(l);

const addresses51 = [
  { country: "Uzbekistan", city: "Tashkent", street: "Lenin St." },
  { country: "Kazakhstan", city: "Almaty", street: "Abaya Ave." },
];
const m = formatAddresses(addresses51);
console.log(m);

const numbers52 = [5, 12, 8, 3, 9, 15, 6, 2];
const n = calculateDividedSum(numbers52);
console.log(n);

const data53 = [
  { id: 1, active: true },
  { id: 2, active: false },
  { id: 3, active: true },
];
const z = getActiveIds(data53);
console.log(z);

const emails54 = ["Ali@EXAMPLE.COM", "Gulsara@TEST.ORG", "Mirjon@DEMO.NET"];
const x = getUsernames(emails54);
console.log(x);
