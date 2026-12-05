const mysql = require('mysql2')
let configdb = require('../config/database')
let eksekusi = configdb.eksekusi



module.exports =
{
    ambilJabatan: function () {
        let syntaxSQL = mysql.format(
            `SELECT * FROM posisi`
        )
        return eksekusi(syntaxSQL)
    }
}