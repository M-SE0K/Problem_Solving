function solution (letter) {
    morse = {
        '.-':'a',   '-...':'b', '-.-.':'c', '-..':'d',  '.':'e',
        '..-.':'f', '--.':'g',  '....':'h', '..':'i',   '.---':'j',
        '-.-':'k',  '.-..':'l', '--':'m',   '-.':'n',   '---':'o',
        '.--.':'p', '--.-':'q', '.-.':'r',  '...':'s',  '-':'t',
        '..-':'u',  '...-':'v', '.--':'w',  '-..-':'x', '-.--':'y',
        '--..':'z'
    };

    letter = letter.split(' ');
    let answer = [];

    letter.forEach((code, index) => {
        answer.push(morse[code]);
    })

    return answer.join('');
}