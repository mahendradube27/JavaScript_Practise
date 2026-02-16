// 3. Count Characters in a String

function countCharInString(str){

    let count = 0

    for(let i = 0 ; i<str.length ; i++){
        count++
    }

    return count
}

console.log(countCharInString('Mahendra'));

function countCharInString1(str1){
    return str1.length
}

console.log(countCharInString1('Mahendra'));