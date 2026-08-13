const product = {
    details : function(id,name,quantity,price)
    {
        this.id = id;
        this.name = name;
        this.quantity = quantity;
        this.price = price;
    },   
    calculate : function(){
        this.total = this.price * this.quantity;
        this.discount = this.total * 0.20;
        this.payable = this.total - this.discount;
    },
    displayAmt : function()
    {
        console.log(`PRODUCT ID: ${this.id}`);
        console.log(`PRODUCT Name: ${this.name}`);
        console.log(`PRODUCT'S Price per unit: Rs.${this.price}`);
        console.log(`Quantity: ${this.quantity}`);
        console.log(`Total Amount: Rs.${this.total}`);
        console.log(`Discount (20%): Rs.${this.discount}`);
        console.log(`Payable Amount: Rs.${this.payable}`);
    }
};

const Products = Object.create(product);
Products.details(101,"Phone",2,500);
Products.calculate();
Products.displayAmt();
