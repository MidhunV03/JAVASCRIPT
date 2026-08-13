class shape
{
    area()
    {
        return 0;
    }
}
class circle extends shape
{   
    constructor(radius)
    {
        super();
        this.r = radius;
    }
    area()
    {
       console.log("THE AREA OF CIRCLE IS : ",(3.1415 * this.r * this.r).toFixed(0))
    }
}
class rectangle extends shape
{

    constructor(len,wid)
    {
        super();
        this.l = len;
        this.w = wid;
    }

    area()
    {
        console.log("THE AREA OF RECTANGLE IS : ",(this.l*this.w).toFixed(0));
    }

}

const c1 = new circle(3);
c1.area();
const r1 = new rectangle(2,4);
r1.area()
