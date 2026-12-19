function solution(s) {
    let numbers = s.split(' ');
    let result = 0; let temp = 0;
    numbers.forEach((num, idx) => {
        if (num !== 'Z') {
            result += parseInt(num);
            temp = parseInt(num);
        }
        else {
            result -= temp;
        }
    });

    return result;
}