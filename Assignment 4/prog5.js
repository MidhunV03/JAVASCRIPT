// class Account{
//     #balance;
//     constructor(acc_no,cust_name,acc_type,) {
//         this.acc_no = acc_no;
//         this.cust_name = cust_name ;
//         this.acc_type= acc_type;
//     }

//     get balance() {
//         return this.#balance;
//     }

//     set balance(b)
//     {
//         this.#balance = b;
//     }

//     display()
//     {
//         console.log(`ACC NO ${this.acc_no}`);
//         console.log(`CUSTOMER NAME  ${this.cust_name}`);
//         console.log(`ACC TYPE ${this.acc_type}`);
//     }
// }

// const res = new Account(1,"CHINESE","SAVINGS");
// res.display();
// res.balance = 500;
// console.log(`BANK BALANCE : ${res.balance}`);

class Temperature {
    constructor(celsius) {
        this._celsius = celsius; 
    }

    get celsius() {
        return this._celsius;
    }

    set celsius(value) {
        this._celsius = value;
    }
}

const temp = new Temperature(25);
temp.celsius = 30;   
console.log(temp.celsius); 
