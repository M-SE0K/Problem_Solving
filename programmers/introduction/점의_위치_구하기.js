function solution(dot) {
    var answer = 0;
    const x = dot[0];   const y = dot[1];

    if (0 < x && 0 < y)      {   answer = 1;  }
    else if (x < 0 && 0 < y) {   answer = 2;  }
    else if (x < 0 && y < 0) {   answer = 3;  }
    else                     {   answer = 4;  }

    return answer;
}