function solution (my_string) {
    let answer = my_string.toLowerCase();
    answer = [...answer].sort().join('');

    return answer;
}