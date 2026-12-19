function solution (sides) {
    let mn = Math.min(...sides);
    return (2 * mn) - 1;
}