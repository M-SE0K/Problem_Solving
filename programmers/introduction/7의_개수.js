function solution (array) {
    let answer = 0;
    array.forEach((num, index) => {
        answer += num.toString().split('7').length - 1;
    });

    return answer;
}