function solution (n, numlist){
    let answer = [];
    numlist.forEach((num, index) => {
        if (num % n === 0){
            answer.push(num);
        }
    });

    return answer;
}