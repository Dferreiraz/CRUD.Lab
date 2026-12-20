const express = require('express')
const loggerMiddleware = require('./middlewares/loggerMiddleware')
const bookRoutes = require('./routes/bookRoutes')

const app = express()

app.use(loggerMiddleware)

app.use('/', bookRoutes)

module.exports = app
