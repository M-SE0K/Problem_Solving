function solution(array) {
    let maximum = [0, 0];
    array.forEach((num, index) => {
        if (maximum[0] <= num){
            maximum[0] = num;
            maximum[1] = index;
        }
    });
    return maximum;
}

function solution(array) {
    let max = Math.max(...array);
    return [max, array.indexOf(max)];
}