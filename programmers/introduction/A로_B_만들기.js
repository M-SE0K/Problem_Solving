function solution (before, after) {
    for (let i = 0; i < before.length; i++) {
        if (after.indexOf(before[i]) !== -1){
            after = after.replace(before[i], '');
        }
    }
    if (after.length === 0)
        return 1;
    else
        return 0;
}