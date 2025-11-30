const mariadb = require('mariadb');
const pool = mariadb.createPool({
    host: 'tarea5.c7c2acoqsdmz.us-east-2.rds.amazonaws.com',
    user: 'admin',
    password: 'Dutch2018%',
    database: 'tarea5',
    port: '3306',
    connectionLimit: 5
});

module.exports = pool;