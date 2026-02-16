
// “Throttling is a technique that ensures a function executes at most once in a specified time interval, no matter how many times the event is triggered.”


function throttle(func , delay){

    let shouldWait =  false

    return function(...args){

        if(shouldWait) return;

        func(...args)

        shouldWait = true

        setTimeout(()=>{
            shouldWait = false
        } , delay)
}

}


function shoot(){
    console.log("Pew! Laser is shoot")
}

let rapidFire = throttle(shoot , 1000)

rapidFire()
rapidFire()
rapidFire()
rapidFire()