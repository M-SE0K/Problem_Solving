function solution(my_string) {
    my_string = my_string.replace(/['a-z']/gi, "");

    let sum = 0;
    for(const num of my_string) {
        sum += parseInt(num);
    }

    return sum;
}