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
