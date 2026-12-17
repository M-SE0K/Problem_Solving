function solution(age) {
    age = age.toString().split('');

    let answer = [];
    age.forEach((num, index) => {
        let number = num.charCodeAt(0) + 49;
        answer.push(String.fromCharCode(number));
    });

    answer = answer.join('');
    return answer;
}