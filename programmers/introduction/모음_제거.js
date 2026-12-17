//정답 코드이며, 다른 사람의 풀이.. 정규표현식을 사용한 코드
function solution(my_string) {
    return my_string.replace(/['aeiou']/g, "");
}

// 정답 코드이지만, 조건식만을 이용한 코드
// function solution(my_string) {
//     let answer = '';
//     for (const ch of my_string) {
//         if (ch !== 'a' && ch !== 'e' && ch !== 'i' && ch !== 'o' && ch !== 'u'){
//             answer += ch;
//         }
//     }
//     return answer;
// }