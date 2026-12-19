function solution (my_str, n) {
    my_str = my_str.split('');
    let answer = [];

    for (let i = 0; i < my_str.length; i++) {
        let str = '', it = 0;
        while(it < n && (it + i) < my_str.length){
            str += my_str[i + it++];
        }

        i += it - 1;
        answer.push(str);
    }

    return answer;
}