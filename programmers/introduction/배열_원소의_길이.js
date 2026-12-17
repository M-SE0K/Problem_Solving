function solution(strlist) {
    //배열 객체 안에 문자열 객체가 담겨 있는 형태임.
    let answer = [];
    strlist.forEach((str, index) => {
        answer.push(str.length);
    });

    return answer;
}