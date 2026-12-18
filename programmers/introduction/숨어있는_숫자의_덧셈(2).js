function solution (my_string) {
    let answer = 0;
    for (let i = 0; i < my_string.length; i++){
        let num = '';

        while('0' <= my_string[i] && my_string[i] <= '9') {
            num += my_string[i++];
            if (my_string.length <= i)
                break;
        }

        if (num !== ''){
            answer += Number.parseInt(num);
        }
    }
    return answer;
}