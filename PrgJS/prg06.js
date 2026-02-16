// string reverse without using inbuilt function

function stringReverse(){

    let string = "India is My Country"
    let result = ""

    for(let i=string.length-1 ; i>=0 ; i--){

        result = result + string[i]
    }

    return result

}

console.log(stringReverse());