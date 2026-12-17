function solution (s1, s2) {
    let answer = 0;
    for (const ch of s1) {
        if (s2.indexOf(ch) !== -1) {
            answer++;
        }
    }

    return answer;
}