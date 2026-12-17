function solution (numbers) {
    var answer = [];
    numbers.forEach((number, index) => {
        answer.push(number * 2);
    });

    return answer;
}