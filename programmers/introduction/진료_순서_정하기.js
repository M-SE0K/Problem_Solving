function solution (emergency) {
    let temp = [...emergency].sort((a, b) => b - a);

    for (let i = 0; i < emergency.length; i++){
        emergency[i] = temp.indexOf(emergency[i]) + 1;
    }

    return emergency
}