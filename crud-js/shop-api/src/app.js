const express = require('express')
const loggermiddleware = require('./middlewares/loggermiddleware')
const productRoutes = require('./routes/productRoutes')

const app = express()

app.use(loggermiddleware)

app.use('/', productRoutes)

module.exports = app
