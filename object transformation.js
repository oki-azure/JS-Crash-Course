// object to another object
const user = { name: "John", city: "Accra", role: "developer" };

const transformed = Object.fromEntries(
  Object.entries(user).map(([key, value]) => [key, String(value).toUpperCase()])
);

console.log(transformed);

// object to array of [key, value] pairs
const product = { id: 101, name: "Laptop", price: 1200 };
const entriesArrays = Object.entries(product);
console.log(entriesArrays);

// object to array of objects
const arrayOfObjects = Object.entries(product).map(([key, value]) => ({ key, value }));
console.log(arrayOfObjects);

// array to objects
const pairs = [["id", 101], ["name", "Laptop"], ["price", 1200]];
const obj = Object.fromEntries(pairs);
console.log(obj);