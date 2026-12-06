const express = require('express');
const app = express()
const port = 3000


let c_beranda       = require('./controllers/c_beranda')
let c_karyawan      = require('./controllers/c_karyawan')

app.set('view engine', 'ejs')       //setting penggunaan template engine untuk express
app.set('views', './views_html')    //setting penggunaan folder untuk menyimpan file .ejs
app.use( express.urlencoded({extended:false}) )

app.get('/', c_beranda.halaman_utama)
app.get('/karyawan', c_karyawan.index)
app.get('/karyawan/detail/:id_kry', c_karyawan.detail)
app.get('/karyawan/tambah', c_karyawan.tambah)
app.post('/karyawan/proses-insert', c_karyawan.proses_insert)
app.get('/karyawan/hapus/:id_kry', c_karyawan.hapus)
app.get('/karyawan/edit/:id_kry', c_karyawan.edit)

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})