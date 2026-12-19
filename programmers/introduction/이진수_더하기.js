function solution(bin1, bin2) {
    let len = bin1 <= bin2 ? bin2.length : bin1.length;

    bin1 = bin1.split('').reverse().join('');
    bin2 = bin2.split('').reverse().join('');

    let _round = 0; let answer = [];
    for (let i = 0; i < len; i++) {

        //모두 1인 경우
        if (bin1[i] === '1' && bin2[i] === '1') {
            if (_round === 0) {
                answer[i] = '0';
                _round++;
            }
            else {
                answer[i] = '1';
            }
        }
        //둘중 하나만 1인 경우
        else if (bin1[i] === '1' || bin2[i] === '1') {
            if (_round === 0) {
                answer[i] = '1';
            }
            else {
                answer[i] = '0';
            }
        }

        //모두 1이 아닌 경우
        else {
            if (_round === 0) {
                answer[i] = '0';
            }
            else {
                answer[i] = '1';
                _round--;
            }
        }
    }
    while ((_round--) !== 0) {
        answer.push('1');
    }
    return answer.reverse().join('');
}