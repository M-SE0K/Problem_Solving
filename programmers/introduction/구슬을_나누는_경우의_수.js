function fact(n) {
    if (n < 0)
        return undefined;

    let result = 1n;
    for (let i = 2n; i <= BigInt(n); i++) {
        result *= i;
    }

    return result;
}

function solution (balls, share) {
    return  Number(fact(balls) / (fact(balls - share) * fact(share)));
}