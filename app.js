const express = require('express');
const app = express()
const port = 3000


app.set('view engine', 'ejs')       //setting penggunaan template engine untuk express
app.set('views', './views_html')    //setting penggunaan folder untuk menyimpan file .ejs


app.get('/', (req, res) => {
    res.render('beranda')
})


app.get('/profil', (req, res) => {
    res.render('biodata')
})


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})