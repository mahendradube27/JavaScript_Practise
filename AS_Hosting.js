
login();

function login() {
    console.log("Login successful");
}


// function host() {
//     console.log(username);   // undefined
//     var username = "Admin";

//     console.log(password);  // ReferenceError
//     let password = "12345";

//     console.log(baseURL);   // ReferenceError
//     const baseURL = "https://example.com";


// }

// host()

function isNan() {
    let a = 'abc';
    console.log(isNaN(a))
    console.log(Number.isNaN(a))

    let value = Number("test");

    if (Number.isNaN(value)) {
        console.log("Invalid number");
    }

}

isNan()

function typeCoersion(){

    let a = "5" + 5
    console.log(a)

    let b = "5" - 5
    console.log(b)

    let c = "5" * 5
    console.log(c)

    let d = "5" / 5
    console.log(d)

    let f = "5" + "5"
    console.log(f)

    let g = "6" - 3
    console.log(g)

}

typeCoersion()


