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

const v1 = new Vehicle();
v1.startEngine;