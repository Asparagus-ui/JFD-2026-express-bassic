const mysql = require('mysql2')
let configdb = require('../config/database')
let eksekusi = configdb.eksekusi


module.exports = 
{
    ambilData_karyawan: function () {
        return eksekusi("SELECT * FROM karyawan")
    },



    ambilData_1karyawan: function (id_kry) {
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
            WHERE karyawan.id = ?;`,
            [id_kry]
        )
        return eksekusi(syntaxSQL)
    },



    insert_karyawan: function (req) {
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
        return eksekusi(syntaxSQL)
    },



    hapus_1karyawan: function (id_kry) {
        let syntaxSQL = mysql.format(
            `DELETE FROM karyawan 
            WHERE id = ?`,
            [id_kry]
        )
        return eksekusi(syntaxSQL)
    }




}