
/*

The E-Commerce Cart Summary (Reduce & Filter)
Context: You have a shopping cart array. You need to calculate the total cost, but only for items that are currently "in stock".

*/

const cart = [
  { name: "Laptop", price: 1000, inStock: true },
  { name: "Mouse", price: 25, inStock: false },
  { name: "Keyboard", price: 50, inStock: true },
  { name: "Monitor", price: 200, inStock: true },
  { name: "USB Cable", price: 10, inStock: false },
];

function cart01(){
    let result = cart.filter(u => u.inStock === true ).reduce((num  , val) => num + val.price , 0)
    return result
}

console.log(cart01())