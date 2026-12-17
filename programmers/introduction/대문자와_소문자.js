function solution(my_string) {
    let answer = '';
    for (let i = 0; i < my_string.length; i++) {
        let ch = my_string[i];

        if (/[a-z]/.test(ch)) { answer += ch.toUpperCase(); }
        else                  {   answer += ch.toLowerCase(); }
    }

    return answer
}