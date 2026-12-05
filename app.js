const express = require('express');
const app = express()
const port = 3000
const moment = require('moment')
moment.locale('id')


let m_karyawan      = require('./models/m_karyawan')
let m_posisi       = require('./models/m_posisi')
let m_departemen    = require('./models/m_departemen')
let m_agama         = require('./models/m_agama')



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



app.get('/karyawan', async (req, res)=>{
    res.render('karyawan/main', {
        data_karyawan: await m_karyawan.ambilData_karyawan(),
        req: req,
    })
})





app.get('/karyawan/detail/:id_kry', async (req,res)=>{
    let id_kry = req.params.id_kry

    // cek jika id_kry bukan angka
    if (isNaN(id_kry)) {
        res.send('<h1>404, parameter tidak dikenali</h1>')
        return
    }
    
    res.render('karyawan/profil', {
        data_karyawan: await m_karyawan.ambilData_1karyawan(id_kry),
        moment: moment
    })
})


app.get('/karyawan/tambah', async (req,res)=>{
    // ambil data dari table jabatan

    res.render('karyawan/form-tambah', {
        listJabatan: await m_posisi.ambilJabatan(),
        listDepartemen: await m_departemen.ambilDepartemen(),
        listAgama: await m_agama.ambilAgama(),
    })
})



app.post('/karyawan/proses-insert', async (req,res)=>{
    // menangkap semua inputan yg dikirim dari browser/frontend
    // req.body
    try {
        // validasi manual dari sini
        if (!req.body.add_nama) {
            return res.send('nama wajib diisi')
        }
        let proses_simpan = await m_karyawan.insert_karyawan(req)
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
        let proses_hapus = await m_karyawan.hapus_1karyawan(id_kry)
        if (proses_hapus.affectedRows) {
            let msg = `Berhasil hapus karyawan`
            res.redirect(`/karyawan?notif=${msg}`)
        }
    } catch (error) {
        console.log(error)
        res.send('500, Internal Server Error')
    }
})





app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})