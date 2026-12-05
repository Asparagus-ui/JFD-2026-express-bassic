const mysql = require('mysql2')

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'jfd_batch60'
})

db.connect(
    console.log('Berhasil terhubung ke mysql\n=================')
)

// untuk menangkap error terkait koneksi dengan mysql
db.addListener('error', function(err) {
    console.log(err)
})


function eksekusi(scriptSQL_dan_parameter) {
    return new Promise( function(resolve, reject) {
        db.query(scriptSQL_dan_parameter, function(errorSQL, hasil) {
            if (errorSQL) {
                reject(errorSQL)
            }
            resolve(hasil)
        })
    })
}


module.exports =
{db, eksekusi}