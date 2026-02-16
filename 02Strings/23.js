function permutations(str) {

    if (str.length === 1) {
        return [str]
    }

    let result = []

    for (let i = 0; i < str.length; i++) {
        let current = str[i]
        let remaining = str.slice(0, i) + str.slice(i + 1)

        let perms = permutations(remaining)

        for (let p of perms) {
            result.push(current + p)
        }
    }

    return result
}

console.log(permutations("ghag"))
