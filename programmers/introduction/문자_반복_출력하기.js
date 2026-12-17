//자바스크립트 String에는 forEach 메서드가 없으므로, 배열로 변환한 뒤 사용하거나 for...of 문을 사용하여야 한다.
//또는 여기서는 for (let i = 0; i < my_string.length; i++)로 해결할 수 있다.

function solution(my_string, n) {
    let answer = '';
    for (const ch of my_string) {
        for (let i = 0; i < n; i++){
            answer += ch;
        }
    }

    return answer;
}