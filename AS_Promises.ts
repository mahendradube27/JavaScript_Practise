
const myPromise = new Promise((resolve, reject) => {

    let success = false

    if (success) {
        resolve("Operation Successful")
    }

    else {
        reject("Operation Fail")
    }
})

myPromise
    .then((message) => {
        console.log("Success : ", message)
    })
    .catch((error) => {
        console.log("Error : ", error)
    })
    .finally(() => {
        console.log("Clined Up Opeartion Finished")
    })



function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
}

wait(1000)
    .then(() => {
        console.log("1 Sec is Passed")
        return 5
    })
    .then((number) => {
        console.log(`Received ${number} ,  multiplying by 2`)
        return number * 2
    })
    .then((result) => {
        console.log(`Final Result : ${result}`)
    })

const p1 = Promise.resolve("User Data")
const p2 = Promise.resolve("Settings")
const p3 = new Promise(resolve => setTimeout(()=> resolve("Notification") , 2000))

Promise.all([p1 ,p2 ,p3])
.then(values => console.log(values))

async function runProcess(){

    try {
        await wait(1000)
        console.log("1 Second Passed")

        const number = 5
        console.log(console.log(`Received ${number} ,  multiplying by 2`))

        const result = number*2
        console.log(`Final Result : ${result}`)
    }

    catch (error){
           console.log("Something went wrong : " ,  error)
    }
}

runProcess()