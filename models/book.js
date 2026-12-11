// models/book.js
const mongoose = require('mongoose')

const bookSchema = new mongoose.Schema({
    title: String,
    author: String,
    subject: String,
    desc: String,
    img: String,
    isAvailable: Boolean
},{ timestamps: true })

const Book = mongoose.model('Book',bookSchema)

module.exports = Book