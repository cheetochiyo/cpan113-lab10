class ProductProperties {
    constructor(name, price, quantity) {
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }

    getTotalValue() {
        return this.price * this.quantity; //used .this to access object properties
    }

    toString() {
        console.log(`Product: ${this.name}, Price: $${this.price}, Quantity: ${this.quantity}`);
    }
}    

class PerishableProductProperties extends ProductProperties {
    constructor(name, price, quantity, expirationDate) {
        super(name, price, quantity); //calling ProductProperties constructor
        this.expirationDate = expirationDate;
    }

    toString() {
         console.log(`Product: ${this.name}, Price: $${this.price}, Quantity: ${this.quantity}, Expiration Date: ${this.expirationDate}`);
    }

    static applyDiscount(products, discount) {
        for (let product of products) {
            newPrice = this.price * 0.1 //multiplying price by 0.1 to add 10% discount
        }
    } 
}   

let firstProduct = new PerishableProductProperties('Juice', '$1.99', '10', '2026-10-17');
firstProduct.toString();

let secondProduct = new PerishableProductProperties('Tea', '$4.99', '3', '2027-12-30');
secondProduct.toString();

class Store {
    constructor() {
        let inventory = [product1, product2, product3, product4, product5];
    }

    addProduct(product) {
        inventory.push();
    }

    getInventoryValue() {
    }

    findProductByName(name) {
        let findProduct = inventory.find();
        console.log(findProduct);
    }
}    

let product1 = new ProductProperties("Beef", 15, 10);
let product2 = new ProductProperties("Iced Coffee", 8, 30);
let product3 = new ProductProperties("Soup", 3, 20);
let product4 = new PerishableProductProperties ("Apple", 1, 100, 20260110);
let product5 = new PerishableProductProperties("Milk", 4, 15, 20260110);

inventory.getInventoryValue();
inventory.applyDiscount(inventory, 0.15);
inventory.findProductByName();