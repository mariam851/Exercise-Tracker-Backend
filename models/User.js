// models/User.js
let users = [];
let idCounter = 1;

class User {
    constructor(username) {
        this.username = username;
        this._id = (idCounter++).toString();
        this.log = [];
    }

    addExercise(description, duration, date = new Date()) {
        this.log.push({
            description,
            duration: Number(duration),
            date: new Date(date).toDateString()
        });
        return this;
    }

    static create(username) {
        const user = new User(username);
        users.push(user);
        return user;
    }

    static find() {
        return users;
    }

    static findById(id) {
        return users.find(u => u._id === id);
    }
}

module.exports = User;
