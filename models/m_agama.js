const mysql = require('mysql2')
let configdb = require('../config/database')
let eksekusi = configdb.eksekusi


module.exports =
{
    
    ambilAgama: function () {
        let syntaxSQL = mysql.format(
            `SELECT * FROM agama`
        )
        return eksekusi(syntaxSQL)
    }
    
    
}