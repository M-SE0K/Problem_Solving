function solution (spell, dic) {
    let result = 0;

    for (const dic_str of dic){
        let flag = true;
        for (const spell_ch of spell) {
            if (dic_str.indexOf(spell_ch) === -1) {
                flag = false;
                break;
            }
        }

        if (flag) { result++;   }
    }
    return result ? 1 : 2;
}