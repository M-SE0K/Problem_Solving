const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function solution(n) {
    for (let i = 0; i < n; i++){
        let answer = '';
        for (let j = 0; j <= i; j++){
            answer += '*';
        }
        console.log(answer);
    }
}

let input = [];

rl.on('line', function (line) {
    input = line.split(' ');
}).on('close', function () {
    solution(input[0]);
});

