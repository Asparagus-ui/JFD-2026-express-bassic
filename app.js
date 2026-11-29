const express = require('express');
const app = express()
const port = 3000
const moment = require('moment')
moment.locale('id')
const mysql = require('mysql2')
const database = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'jfd_batch 1'
})
database.connect()


app.set('view engine', 'ejs')       //setting penggunaan template engine untuk express
app.set('views', './views_html')    //setting penggunaan folder untuk menyimpan file .ejs
app.use( express.urlencoded({extended:false}))


app.get('/', (req, res) => {
    res.render('beranda')
})


app.get('/profil', (req, res) => {
    let namaLengkap = 'Aji Kowiyu'
    let dataKaryawan = [
        {
            id:1,
            nama: 'naruto'
        },
        {
            id:2,
            nama: 'sakura'
        },
        {
            id:3,
            nama: 'sasuke'
        },
    ]

    res.render('biodata', {
        techleadNama: namaLengkap,
        staff: dataKaryawan,
    }) 
})


function ambilData_karyawan() {
    return new Promise( function(resolve, reject) {
        database.query("SELECT * FROM karyawan", function(errorSQL, hasil) {
            if (errorSQL) {
                throw reject(errorSQL)
            }
            resolve(hasil)
        })
    })
    database.end()
}


app.get('/karyawan', async (req, res)=>{
    res.render('karyawan/main', {
        data_karyawan: await ambilData_karyawan()
    })
})


function ambilData_1karyawan(id_kry) {
    let syntaxSQL = mysql.format(
        `SELECT * FROM karyawan 
        WHERE id = ?`,
        [id_kry]
    )

    return new Promise( function(resolve, reject) {
        database.query(syntaxSQL, function(errorSQL, hasil) {
            if (errorSQL) {
                throw reject(errorSQL)
            }
            resolve(hasil)
        })
    })
    database.end()
}


app.get('/karyawan/detail/:id_kry', async (req,res)=>{
    let id_kry = req.params.id_kry

    // cek jika id_kry bukan angka
    if (isNaN(id_kry)) {
        res.send('<h1>404, parameter tidak dikenali</h1>')
        return
    }

    res.render('karyawan/profil', {
        data_karyawan: await ambilData_1karyawan(id_kry),
        moment: moment
    })
})

app.get('/karyawan/tambah', (req,res)=>{
    res.render('karyawan/form-tambah')
})


app.post('/karyawan/proses-insert', (req,res)=>{
    // menangkap semua inputan yg dikirim dari browser/frontend
    res.send(req.body)
})


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})