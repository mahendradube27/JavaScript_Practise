
function test (a : number , b : number){
    try {

        if( b == 0){
            throw new Error("Division by Zero is not allowed")
        }
            console.log(a/b)
    }

    catch (error :any ) {
        console.log(`Got Error :- ${error.message}`)
    }

    finally {
        console.log("Operation Complete")
    }
}

test(10 , 0)


class ValidationError extends Error {

    constructor (message : string){
        super(message)
        this.name = "ValidationError"
    }
}

function validateEmail(email : string) : void {

    if(!email.includes("@")){
        throw new ValidationError("Invalid Email Address")
    }
}

try{
    validateEmail("wrongEmail")
}
catch(error:unknown){
    if(error instanceof ValidationError){
        console.log(error.name)
        console.log(error.message)
    }
}

finally {
    console.log("Code is Done")
}



