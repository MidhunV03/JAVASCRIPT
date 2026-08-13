class Vehicle
{
    constructor ()
    {
        if(this.constructor == Vehicle)
        {
            throw new Error("Cannot instantiate abstract class");
        }
    }

    startEngine()
    {
        throw new Error("Method must be implemented")
    }
}
class car extends Vehicle
{
    startEngine()
    {
        console.log("Method Implemented in Car class")
    }
}
class bike extends Vehicle
{
    startEngine()
    {
        console.log("Method Implemented in bike class")
    }
}
const c = new car();
c.startEngine();

const b = new bike();
b.startEngine();