//여기서 헷갈렸던 개념은 다음과 같다.
//numbers.length가 메서드인줄 알았지만 자바스크립트 객체 내부의
// 즉, numbers 배열 객체 내부의 프로퍼티라고 한다. 그러기에 함수 호출 방식인 '()'을 사용하지 않는 것이다.
function solution(numbers){

    var sum = 0;
    numbers.forEach((number, index) => {
        sum += number;
    });

    const answer = sum / numbers.length;
    return answer
}