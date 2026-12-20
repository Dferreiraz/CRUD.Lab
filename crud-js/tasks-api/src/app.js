const express = require('express')
const loggerMiddleware = require('./middlewares/loggerMiddleware')
const taskRoutes = require('./routes/taskRoutes')

const app = express()

app.use(loggerMiddleware)

app.use('/', taskRoutes)

module.exports = app
