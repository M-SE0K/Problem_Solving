//다른 사람 풀이 참고.. 최적화 버전
/*
기존 풀이 방식에서 최적화를 진행하여 기존 실행시간 대비 1/60 이상의 실행 시간을 확보했다. 이유는 다음과 같다.
문자열은 불변성을 가지고 있기에 매 반복마다 '+' 연산자를 통해 단순하게 배열에 삽입하는 것이 아닌 피연산자 두 개를 실제로 복사 이후 하나의 문자열로 만들어
메모리 공간에 저장하는 방식으로 진행된다. 이렇게 되면 O(cipher.length/n)^2의 시간 복잡도를 발생하게 된다. 시간 복잡도가 O(N^2)에 수렴하게 되는 이유는
앞서 언급한 문자열 복사 연산으로 인함이다. 이를 획기적으로 줄이기 위해서는 직관으로 가지고 있는 단순하게 문자열 맨 끝에 삽입한다는 그 직관 자체를 가지고 만들면
된다. 불변성이 존재하지 않는 배열을 가지고 매 반복마다 O(1) 연산인 push를 하여 해당 문자들을 확보하여 O(cipher.length / n)의 시간복잡도를 확보하고
이후 join 연산을 통해 O(N)으로 문자열로 이어 붙여 만들어 내면 전체 시간복잡도는 O(N)이 되는 것이다.
*/
function solution(cipher, code) {
    let answer = [];
    for (let i = code - 1; i < cipher.length; i+=code) {
        answer.push(cipher[i]);
    }

    return answer.join('');
}

//기존 풀이 방식
function solution(cipher, code) {
    let answer = [];
    for (let i = code - 1; i < cipher.length; i+=code) {
        answer.push(cipher[code]);
    }
    answer.join('');
    return answer;
}

