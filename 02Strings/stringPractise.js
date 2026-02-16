
function practise(str){
 
  let vowels = 'aeiouAEIOU'
  let vowelsCount = 0
  let consonantsCount = 0

  for(let char of str){
    if(vowels.includes(char)){
        vowelsCount++
    }
    else if(char >= 'a' && char <= 'z'){
        consonantsCount++
    }
  }

  return {vowelsCount , consonantsCount}
}


console.log(practise('Automation123'))