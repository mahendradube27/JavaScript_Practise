function decompress(str) {
    let result = ""
    let i = 0

    while (i < str.length) {
        let char = str[i]
        i++

        let num = ""

        // read all digits (for counts > 9)
        while (i < str.length && !isNaN(str[i])) {
            num += str[i]
            i++
        }

        result += char.repeat(Number(num))
    }

    return result
}

console.log(decompress("a3b2c1"))  // aaabbc
