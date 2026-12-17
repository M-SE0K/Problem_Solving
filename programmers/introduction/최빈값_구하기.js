function solution(array) {
    const count_number = new Array(1000).fill(0);

    array.forEach((element) => {
        count_number[element]++;
    });

    let maxCount = 0;
    let answer = -1;
    let isTie = false;

    for (let i = 0; i < count_number.length; i++) {
        if (count_number[i] > maxCount) {
            maxCount = count_number[i];
            answer = i;
            isTie = false;
        } else if (count_number[i] === maxCount) {
            isTie = true;
        }
    }

    return isTie ? -1 : answer;
}