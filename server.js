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


//CRUD
//HOME
app.get('/',(req,res) => {
    res.render('home.ejs')
})

//NEW
app.get(('/books/new'), (req,res) => {
    res.render('books/new.ejs')
})

//CREATE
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

//INDEX
app.get(('/books'), async (req,res) => {
    const allBooks = await Book.find({})
    console.log(allBooks)
    res.render('books/index.ejs' , {
        books: allBooks
    })
})

//SHOW
app.get(('/books/:bookId'), async (req,res) => {
    const foundBook = await Book.findById(req.params.bookId)
    console.log(foundBook)
    res.render('books/show.ejs' , {book: foundBook})
})

//DESTROY
app.delete('/books/:bookId', async(req,res) => {
    const deletedBook = await Book.findByIdAndDelete(req.params.bookId)
    res.redirect('/books')
})

//EDIT
app.get(('/books/:bookId/edit'), async(req,res) => {
    const foundBook = await Book.findById(req.params.bookId)
    res.render('books/edit.ejs',{book: foundBook})
})

//UPDATE
app.put(('/books/:bookId'), async (req,res) => {
  if(req.body.isAvailable === 'on'){
    req.body.isAvailable = true
  }else{
    req.body.isAvailable = false
  }
    await Book.findByIdAndUpdate(req.params.bookId,req.body)
    res.redirect(`/books/${req.params.bookId}`)
})

app.listen(3000, () => {
    console.log('Listening on port 3000')
})