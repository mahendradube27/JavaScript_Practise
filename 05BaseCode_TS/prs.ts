
function fullN(first: string): string;
function fullN(first: string, last: string): string;

function fullN(first: string, last?: string): string {

    if (last !== undefined) {
        return first + last
    }

    else {
        return first
    }
}

console.log(fullN("Mahendra"))
console.log(fullN("Mahendra" , "Dube"))
