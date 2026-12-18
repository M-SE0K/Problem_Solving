//내 풀이
/*
전달 받은 파라미터의 target을 문자열로 변환하고 start <= end 구간에서 발생하는 Number를
모두 String 형으로 변환 후 indexOf를 사용하여 직관으로 풀이함.
*/
function solution(start, end, target){
    target += '';
    let cnt = 0;

    for (let current = start; current <= end; current++) {
        let cur = current.toString(), idx = 0;
        let check = cur.indexOf(target, idx);

        while(check !== -1) {
            idx = check + 1;
            cnt++;
            check = cur.indexOf(target, idx);
        }
    }

    return cnt;
}

//다른 사람 풀이
/*
String과 Number 사이의 '+'에서 문자열 연결 연산자가 되는 특성을 이용하여 구간 내의 모든 정수를 하나의 문자열로 연결함.
이를 통해 코드를 매우 간결하게 생성하였고, 전체 문자열과 분리된 배열을 생성하기에 메모리 효율은 내 풀이보단 낮음. 왜냐면 전체 숫자를
하나의 문자열로 유지해야하고, split() 결과 배열까지 생성하기 때문임. 가장 큰 것은 시간복잡도가 start <= end 사이의 모든 정수를 문자열로 연결하기 때문임.
*/
function solution(start, end, target) {
    let answer = '';
    for (let current = start; current <= end; current++){
        answer += current;
    }
    return answer.split(target + '').length - 1;
}