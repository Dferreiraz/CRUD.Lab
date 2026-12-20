const express = require('express')
const cors = require('cors')

const bookApp = require('./book-api/src/app')
const tasksApp = require('./tasks-api/src/app')
const productsApp = require('./products-api/src/app')
const shopApp = require('./shop-api/src/app')

const app = express()
const PORT = process.env.PORT || 3000

// Middlewares globais (cross-cutting concerns)
app.use(cors())
app.use(express.json())

// Índice de módulos disponíveis
app.get('/', (req, res) => {
    res.json({
        name: 'CRUD Lab - API Gateway',
        version: '1.0.0',
        modules: {
            books: '/api/books',
            tasks: '/api/tasks',
            products: '/api/products',
            shop: '/api/shop'
        }
    })
})

// Montagem dos módulos independentes sob prefixos únicos
app.use('/api/books', bookApp)
app.use('/api/tasks', tasksApp)
app.use('/api/products', productsApp)
app.use('/api/shop', shopApp)

// Fallback 404
app.use((req, res) => {
    res.status(404).json({ message: `Rota não encontrada: ${req.method} ${req.originalUrl}` })
})

app.listen(PORT, () => {
    console.log(`🚀 API Gateway do CRUD Lab rodando na porta ${PORT}`)
})
