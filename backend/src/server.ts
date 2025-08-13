import express from 'express'
import contactsRoutes from './routes/contacts.routes'
import cors from 'cors'

const server = express()

const PORT = process.env.PORT || 'Porta não encontrada'

server.use(express.json())
server.use(express.urlencoded({ extended: true }))
server.use(cors())

server.use(contactsRoutes)

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})