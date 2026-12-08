function add(n1, n2) {
   return n1 + n2
}

console.log(add(10, "20"))
console.log(typeof add(10, "20"))


function showData(name = "UN", age, country = "UN") {
  return `${name} - ${age} - ${country}`;
}

console.log(showData(undefined, 40, "IQ"));

