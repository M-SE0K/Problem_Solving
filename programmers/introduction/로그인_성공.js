function solution (id_pw, db) {
    let users = new Map();
    let [user_id, user_pw] = id_pw;

    db.forEach((user, index) => users.set(user[0], user[1]));
    if (users.get(user_id) !== undefined) { return user_pw === users.get(user_id) ? 'login' : 'wrong pw';   }
    else    {   return 'fail';  }
}