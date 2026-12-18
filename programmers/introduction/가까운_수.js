function solution(array, n) {
    if (array.length === 0) return null; // 필요에 따라 방어 처리

    let minimum = Infinity;
    let answer = Infinity;

    for (const num of array) {
        const diff = Math.abs(n - num);
        if (diff < minimum || (diff === minimum && num < answer)) {
            minimum = diff;
            answer = num;
        }
    }

    return answer;
}
