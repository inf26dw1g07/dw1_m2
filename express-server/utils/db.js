const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'mysql', 
    user: 'root', 
    password: '12345678', 
    database: 'coffee_shops_db'
})

connection.connect((err) => {
    if (err) {
        console.log('Error on database connection.'); 
        throw err; 
    }
    console.log('Database connection active.'); 
}); 

module.exports = connection; 
