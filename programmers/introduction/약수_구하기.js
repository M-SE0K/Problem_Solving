function solution(n) {
    let answer = [];
    let range = Math.sqrt(n);
    for (let i = 1; i < range; i++) {
        if (n % i === 0) {
            answer.push(i);
            answer.push(n / i);
        }
    }

    if (Number.isInteger(range)) {
        answer.push(range);
    }

    answer.sort((a, b) => a - b);
    return answer;
}