/*
Callback Function
콜백함수는 다른 함수의 인자로 전달되어, 그 함수 내부에서 특정 시점이나 조건이 되었을 때 호출되는 함수이다.
*/

function solution(numbers) {
    var answer = 0;

    numbers.sort((a, b) => b - a);
    answer = numbers[0] * numbers[1];

    return answer;
}