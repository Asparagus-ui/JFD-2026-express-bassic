const mysql = require('mysql2')
let configdb = require('../config/database')
let eksekusi = configdb.eksekusi


module.exports =
{
    ambilDepartemen: function () {
        let syntaxSQL = mysql.format(
            `SELECT * FROM departemen`
        )
        return eksekusi(syntaxSQL)
    }
}