const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./products.db", (err) => {
    if (err) {
        console.log(err.message);
    } else {
        console.log("Connected to SQLite Database");
    }
});

db.serialize(() => {

    db.run(`
        CREATE TABLE IF NOT EXISTS products(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            category TEXT
        )
    `);

    db.get("SELECT COUNT(*) AS count FROM products", (err, row) => {

        if (row.count === 0) {

            const stmt = db.prepare("INSERT INTO products(name,category) VALUES(?,?)");

            stmt.run("Apple iPhone 15","Mobile");
            stmt.run("Samsung Galaxy S24","Mobile");
            stmt.run("OnePlus 13","Mobile");

            stmt.run("Dell Inspiron","Laptop");
            stmt.run("HP Pavilion","Laptop");
            stmt.run("MacBook Air","Laptop");

            stmt.run("Sony Headphones","Accessories");
            stmt.run("Boat Earbuds","Accessories");
            stmt.run("Logitech Mouse","Accessories");

            stmt.run("Apple Watch","Wearable");
            stmt.run("Samsung Watch","Wearable");
            stmt.run("Fitbit Charge","Wearable");

            stmt.finalize();

        }

    });

});

module.exports = db;