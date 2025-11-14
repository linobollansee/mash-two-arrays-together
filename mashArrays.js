// Function to mash two arrays together using modern JavaScript
// Funktion, um zwei Arrays mit modernem JavaScript zusammenzuführen
const mashArrays = (arr1, arr2) => {
  // Use flatMap to interleave elements from both arrays
  // Verwenden Sie flatMap, um Elemente aus beiden Arrays zu verweben
  return arr1.flatMap((item, index) => [item, arr2[index]]);
};

// Alternative 1: Using a traditional for loop (Easy)
// Alternative 1: Verwenden einer traditionellen for-Schleife (Einfach)
/*
function mashArrays(arr1, arr2) {
  const result = [];
  for (let i = 0; i < arr1.length; i++) {
    result.push(arr1[i], arr2[i]);
  }
  return result;
}
*/

// Alternative 4: Using a while loop (Easy)
// Alternative 4: Verwenden einer while-Schleife (Einfach)
/*
const mashArrays = (arr1, arr2) => {
  const result = [];
  let i = 0;
  while (i < arr1.length) {
    result.push(arr1[i], arr2[i]);
    i++;
  }
  return result;
};
*/

// Alternative 5: Using forEach (Easy)
// Alternative 5: Verwenden von forEach (Einfach)
/*
const mashArrays = (arr1, arr2) => {
  const result = [];
  arr1.forEach((item, index) => {
    result.push(item, arr2[index]);
  });
  return result;
};
*/

// Alternative 2: Using reduce (Intermediate)
// Alternative 2: Verwenden von reduce (Mittel)
/*
const mashArrays = (arr1, arr2) => {
  return arr1.reduce((acc, item, index) => {
    acc.push(item, arr2[index]);
    return acc;
  }, []);
};
*/

// Alternative 7: Using concat inside a loop (Intermediate)
// Alternative 7: Verwenden von concat in einer Schleife (Mittel)
/*
const mashArrays = (arr1, arr2) => {
  let result = [];
  for (let i = 0; i < arr1.length; i++) {
    result = result.concat(arr1[i], arr2[i]);
  }
  return result;
};
*/

// Alternative 6: Using map and flat (Intermediate)
// Alternative 6: Verwenden von map und flat (Mittel)
/*
const mashArrays = (arr1, arr2) => {
  return arr1.map((item, index) => [item, arr2[index]]).flat();
};
*/

// Alternative 10: Using zip-like pairing and flat (Intermediate)
// Alternative 10: Verwenden von zip-ähnlichem Pairing und flat (Mittel)
/*
const mashArrays = (arr1, arr2) => {
  const pairs = arr1.map((item, index) => [item, arr2[index]]);
  return [].concat(...pairs);
};
*/

// Alternative 8: Using recursion (Advanced)
// Alternative 8: Verwenden von Rekursion (Fortgeschritten)
/*
const mashArrays = (arr1, arr2, result = [], index = 0) => {
  if (index === arr1.length) return result;
  return mashArrays(arr1, arr2, [...result, arr1[index], arr2[index]], index + 1);
};
*/

// Alternative 9: Using a generator function (Advanced)
// Alternative 9: Verwenden einer Generatorfunktion (Fortgeschritten)
/*
function* mashArraysGenerator(arr1, arr2) {
  for (let i = 0; i < arr1.length; i++) {
    yield arr1[i];
    yield arr2[i];
  }
}
const mashArrays = (arr1, arr2) => [...mashArraysGenerator(arr1, arr2)];
*/

// Alternative 11: Using a stack-based approach (Advanced)
// Alternative 11: Verwenden eines Stack-basierten Ansatzes (Fortgeschritten)
/*
const mashArrays = (arr1, arr2) => {
  const result = [];
  const stack = [...arr1.map((item, index) => [item, arr2[index]])];
  while (stack.length) {
    result.push(...stack.shift());
  }
  return result;
};
*/

// Example usage
// Beispielverwendung
console.log(mashArrays([1, 2, 3], ["a", "b", "c"])); // [1, 'a', 2, 'b', 3, 'c']
console.log(mashArrays(["x", "y"], [10, 20])); // ['x', 10, 'y', 20]
console.log(mashArrays([true, false], ["yes", "no"])); // [true, 'yes', false, 'no']
console.log(mashArrays(["left", "right", "center"], [0, 1, 2])); // ['left', 0, 'right', 1, 'center', 2]
