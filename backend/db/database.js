const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database.sqlite");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      price INTEGER
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      productName TEXT,
      quantity INTEGER,
      buyerName TEXT,
      address TEXT,
      status TEXT
    )
  `);

  db.run(
    `INSERT OR IGNORE INTO products (id, name, price) VALUES
    (1,'Tomato',30),
    (2,'Potato',25),
    (3,'Apple',120)`
  );
});

module.exports = db;
