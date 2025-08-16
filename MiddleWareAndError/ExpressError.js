class ExpressError extends Error{
    constructor(status,message){
        super();
        //The super() function is used to call the constructor of the parent class. It allows you to access properties and methods of the parent class within the child class.
        this.status=status;
        this.message=message;
    }
}

module.exports=ExpressError;