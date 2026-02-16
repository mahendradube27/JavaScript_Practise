

function fetch(callBack){
   
    console.log('Fetching Data...')
    callBack()
}

function onSuccess(){
    console.log('Operation is Successful')
}

fetch(onSuccess)


function hof(name){
    return function greet(msg){
        return `${name} ${msg}`
    }
}

let callHOF = hof("Mahendra")("JS is Hard")
console.log(callHOF)


