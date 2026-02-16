
// “Debouncing is a technique to delay function execution until a certain time has passed since the last event occurred.”

function debounce(func , delay){
    let timer;

    return function (...args){
        clearTimeout(timer);
        timer = setTimeout(()=>{
            func(...args)
        } , delay)
    }
}


function sayHello(input){
    console.log("Saving Data = " + input)
}

const processChange = debounce(sayHello , 2000)

processChange('H')
processChange('He')
processChange('Hel')
processChange('Hell')
processChange('Hello')