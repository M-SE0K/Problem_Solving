function solution(number1, denom1, number2, denom2) {
    var number = (number1 * denom2) + (number2 * denom1);
    var denom = denom1 * denom2;

    var answer = 1;
    const min = Math.min(denom, number);

    for (let i = 1; i <= min; i++){
        if ((number % i === 0) && (denom % i === 0)) {
            answer = i;
        }
    }

    number /= answer;
    denom /= answer;

    var fraction = [number, denom];
    return fraction;
}