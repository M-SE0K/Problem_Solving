function solution (s) {
    let answer = [];
    let hit_map = new Array(27).fill(0);

    for (let i = 0; i < s.length; i++) {
        hit_map[s[i].charCodeAt(0) - 97]++;
    }

    for (let i = 0; i < hit_map.length; i++) {
        if (hit_map[i] === 1)
            answer.push(String.fromCharCode(i + 97));
    }
    return answer.join('');

}