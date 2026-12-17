function solution (num, k) {
    num += '';
    let answer = num.indexOf(k+'');

    return answer === -1 ? -1 : answer + 1;
}