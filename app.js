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
app.use( express.urlencoded({extended:false}) )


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
        data_karyawan: await ambilData_karyawan(),
        req: req,
    })
})


function ambilData_1karyawan(id_kry) {
    let syntaxSQL = mysql.format(
        `SELECT
            karyawan.*,
            posisi.nama as jabatan_nama,
            departemen.nama as section_nama,
            agama.nama as agama_nama
        FROM karyawan
        LEFT JOIN posisi ON posisi.id = karyawan.jabatan_id
        LEFT JOIN departemen ON departemen.id = karyawan.section_id
        LEFT JOIN agama ON agama.id = karyawan.agama_id
        WHERE karyawan.id = ?`,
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


app.get('/karyawan/tambah', async (req,res)=>{
    // ambil data dari table jabatan

    res.render('karyawan/form-tambah', {
        listJabatan: await ambilJabatan(),
        listDepartemen: await ambilDepartemen(),
        listAgama: await ambilAgama(),
    })
})


function ambilJabatan() {
    let syntaxSQL = mysql.format(
        `SELECT * FROM posisi`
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

function ambilDepartemen() {
    let syntaxSQL = mysql.format(
        `SELECT * FROM departemen`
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

function ambilAgama() {
    let syntaxSQL = mysql.format(
        `SELECT * FROM agama`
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


function insert_karyawan(req) {
    let syntaxSQL = mysql.format(
        `INSERT INTO karyawan SET ?`,
        [{
            // nama kolom sql: nama form di html
            nama            : req.body.add_nama,
            nik             : req.body.add_nik,
            gender          : req.body.add_gender,
            tanggal_lahir   : req.body.add_tanggal_lahir,
            alamat          : req.body.add_alamat,
            jabatan_id      : req.body.add_jabatan,
            section_id      : req.body.add_departemen,
            agama_id        : req.body.add_agama,
        }]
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


app.post('/karyawan/proses-insert', async (req,res)=>{
    // menangkap semua inputan yg dikirim dari browser/frontend
    // req.body
    try {
        // validasi manual dari sini
        if (!req.body.add_nama) {
            return res.send('nama wajib diisi')
        }
        let proses_simpan = await insert_karyawan(req)
        console.log(proses_simpan)
        if (proses_simpan.affectedRows) {
            let msg = `Berhasil menambahkan karyawan baru ${req.body.add_nama}`
            res.redirect(`/karyawan?notif=${msg}`)
        }
    }
    catch (error) {
        console.log(error)
        res.send('500, Internal Server Error')
    }
})


app.get('/karyawan/hapus/:id_kry', async (req, res)=>{
    let id_kry = req.params.id_kry

    // cek jika id_kry bukan angka/number
    if (isNaN(id_kry)) {
        res.send('<h1>404, parameter tidak dikenali</h1>')
        return
    }

    // jika id_kry adalah angka/number
    try {
        // proses hapus
        let proses_hapus = await hapus_1karyawan(id_kry)
        if (proses_hapus.affectedRows) {
            let msg = `Berhasil hapus karyawan`
            res.redirect(`/karyawan?notif=${msg}`)
        }
    } catch (error) {
        console.log(error)
        res.send('500, Internal Server Error')
    }
})


function hapus_1karyawan(id_kry) {
    let syntaxSQL = mysql.format(
        `DELETE FROM karyawan 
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



app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})