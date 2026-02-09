class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
}

class Transaction {
  constructor() {
    this.products = [];
    this.total = 0;
  }

  addToCart(product, qty) {
    this.products.push({
      product: product,
      qty: qty,
    });
    this.total += product.price * qty;
  }

  showTotal() {
    console.log("Current total:", this.total);
    return this.total;
  }
  
  clearCart() {
    this.products = [];
    this.total = 0;
  }
  checkout() {
    console.log("RECEIPT");
    for (let x = 0; x < this.products.length; x++) {
      console.log(
        this.products[x].product.name,
        this.products[x].qty,
        "pcs",
        "@",
        this.products[x].product.price,
      );
    }
    this.clearCart()
  }
}

const oatMilk = new Product("oatMilk", 15000);
const coffeeBeans = new Product("coffeeBeans", 20000);
const toast = new Product("toast", 8000);

const transaction = new Transaction();

transaction.addToCart(coffeeBeans, 2);
transaction.addToCart(oatMilk, 3);
transaction.addToCart(toast, 8);

transaction.showTotal();
transaction.checkout();
console.log(transaction)