function solution (numbers) {
    let mapping_numbers = {
        'zero': 0,
        'one': 1,   'two': 2,   'three': 3,
        'four': 4,  'five': 5,  'six': 6,
        'seven': 7, 'eight': 8, 'nine': 9
    };
    let answer = [];
    while(numbers.length) {
        let str = numbers.match(/zero|one|two|three|four|five|six|seven|eight|nine/);

        if (str) {
            numbers = numbers.replace(str, '');
            str = str[0];
            answer.push(mapping_numbers[str] + '');
        }
    }
    return parseInt(answer.join(''));
}