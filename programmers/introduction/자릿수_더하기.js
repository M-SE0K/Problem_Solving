function solution (n){
    n += '';
    let sum = 0;

    for (const ch of n){
        sum += parseInt(ch);
    }

    return sum;
}