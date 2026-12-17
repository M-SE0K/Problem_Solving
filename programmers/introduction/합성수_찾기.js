function check(value){
    for (let i = 2; i <= Math.sqrt(value); i++) {
        if (value % i === 0)
            return true;
    }
    return false;
}

function solution(n) {
    let count = 0;
    for (let i = 4; i <= n; i++){
        if (check(i))
            count++;
    }

    return count;
}