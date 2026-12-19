function solution(keyinput, board) {
    let dir = {
        'left':     [-1, 0],
        'right':    [1, 0],
        'up':       [0, 1],
        'down':     [0, -1]
    };

    let cur_x = parseInt(board[0] / 2);
    let cur_y = parseInt(board[1] / 2);

    for (const key of keyinput) {
        let nx = cur_x + dir[key][0], ny = cur_y + dir[key][1];
        if (nx < 0 || ny < 0 || board[0] <= nx || board[1] <= ny) {     continue;   }
        [cur_x, cur_y] = [nx, ny];
    }

    return [cur_x - parseInt(board[0] / 2), cur_y - parseInt(board[1] / 2)]
}