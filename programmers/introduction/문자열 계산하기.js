function solution (my_string) {
    my_string = my_string.split(' ');

    let sign = 1, sum = 0;
    for (const token of my_string) {
        if (token === '+')          {    sign = 1;   }
        else if (token === '-')     {    sign = -1;  }
        else                        {    sum  += sign * (parseInt(token));  }
    }

    return sum;
}