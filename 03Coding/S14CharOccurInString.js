
function charOccuranceInString(str , char){

    let count = 0 

    for (let value of str){

        if (value === char){
            count++
        }
    }

    return count
}


console.log(charOccuranceInString('Mahendra', 'a'));

console.log("################# Practise ###################")

function charOccur(str , char){

    count = 0 

    for(let value of str){

        if (value === char){
            count++
        }
    }

    return `count of '${char}' is ` + count
}

console.log(charOccur('Mahendra', 'a'));
console.log(charOccur('MMMMahendra', 'M'));