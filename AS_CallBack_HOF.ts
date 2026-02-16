
function greetingHello(name, callback) {

    setTimeout(() => {
        console.log(`Hello ${name}`)
        callback()
    } , 1000)
    
    console.log('HOF') // Event Loop
}

function sayHi() {

    console.log("Welcome to JavaScript")

}

greetingHello("Mahendra", sayHi)