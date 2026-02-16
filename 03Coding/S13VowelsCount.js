
function vowelCountinString(str){

    let vowels = 'aeiouAEIOU'
    let vowelCount = {}

    for(let char of str){

        if(vowels.includes(char)){
            vowelCount[char.toLowerCase()] =  (vowelCount[char.toLowerCase()] || 0) +1
        }
    }

    return vowelCount
}

console.log(vowelCountinString('Mahendra'));

console.log("######### Practise ##############")

function vc(str){

    let vowels = "aeiouAEIOU"
    let vowelsCount = {}

    for(let char of str){

        if(vowels.includes(char)){

            vowelsCount[char.toLowerCase()] = (vowelsCount[char.toLowerCase()] || 0) + 1
        }
    }

    return vowelsCount
}

console.log(vc('Mahendra'));