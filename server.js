//Importing packages
const express = require('express')

const dotenv = require('dotenv')
dotenv.config()

const mongoose = require('mongoose')

const morgan = require('morgan')

const methodOverride = require('method-override')

//Invoke express
const app = express()

//Import 'Book' model
const Book = require('./models/book.js')
//mongoose/mongodb connection
mongoose.connect(process.env.MONGODB_URI).catch((error) => {
  console.log('MongoDB connection error:', error.message)
})

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name} 📚`)
})

//Middleware
app.use(morgan('dev'))

//Can interperet our form data
app.use(express.urlencoded({ extended: false }))

app.use(express.static('public'))

app.use(methodOverride('_method'))

app.get('/',(req,res) => {
    res.render('home.ejs')
})

app.listen(3000, () => {
    console.log('Listening on port 3000')
})

app.get(('/books/new'), (req,res) => {
    res.render('books/new.ejs')
})

app.post(('/books'), async(req,res) => {
  if(req.body.isAvailable === 'on'){
    req.body.isAvailable = true
  }else{
    req.body.isAvailable = false
  }
  const createdBook = await Book.create(req.body)
  console.log(createdBook)
  res.redirect('/books')
  
})

app.get(('/books'), async (req,res) => {
    const allBooks = await Book.find({})
    console.log(allBooks)
    res.render('books/index.ejs' , {
        books: allBooks
    })
})