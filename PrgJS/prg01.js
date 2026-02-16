
// Remove Duplicate Characters from string

function removeDuplicateChar(){

    let str = 'priya riya supriya'
    let result = str.split('').filter((item , index , arr) => {
        return arr.indexOf(item)==index 
    }).join('')
    return result ;
}

console.log(removeDuplicateChar());