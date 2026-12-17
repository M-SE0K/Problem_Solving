/*
String.prototype.split()은 JavaScript에서 대상 문자열을 지정한 구분자(separator) 기준으로 나누어,
분리된 부분 문자열들을 담은 새 배열(Array)을 반환하는 메서드이다.
`str.split(separator, limit)`
    - separator(선택): 문자열을 자르는 기준이 되는 구분자(문자열, regExp)이며, 구분자 자체는 결과 배열에서 제외된다.
    - limit(선택): 반환할 배열의 최대 요소 개수 지정
*/
function solution(order) {
    let answer = (''+order).split(/[3|6|9]/);
    console.log(answer);

    return answer.length - 1;
}