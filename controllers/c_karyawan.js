const moment = require('moment')
moment.locale('id')

let m_karyawan      = require('../models/m_karyawan')
let m_jabatan       = require('../models/m_posisi')
let m_departemen    = require('../models/m_departemen')
let m_agama         = require('../models/m_agama')


module.exports =
{
    index: async (req, res)=>{
        res.render('karyawan/main', {
            data_karyawan: await m_karyawan.ambilData_karyawan(),
            req: req,
        })
    },


    detail: async (req,res)=>{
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
    },


    tambah: async (req,res)=>{
        // ambil data dari table jabatan

        res.render('karyawan/form-tambah', {
            listJabatan: await m_jabatan.ambilJabatan(),
            listDepartemen: await m_departemen.ambilDepartemen(),
            listAgama: await m_agama.ambilAgama(),
        })
    },



    proses_insert: async (req,res)=>{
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
    },


    hapus: async (req, res)=>{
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
    },

edit: async (req,res)=>{
        let id_kry = req.params.id_kry
        res.render('karyawan/form-edit', {
            data_karyawan   : await m_karyawan.ambilData_1karyawan(id_kry),
            listJabatan     : await m_jabatan.ambilJabatan(),
            listDepartemen  : await m_departemen.ambilDepartemen(),
            listAgama       : await m_agama.ambilAgama(),
            moment          : moment,
        })
    },
}