const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const authRoutes = require("./routes/auth")
const userRoutes = require("./routes/users")
const postRoutes = require("./routes/posts")

const app = express()

// Middlewares
app.use(
  cors({
    origin: "http://localhost:4200", // URL del frontend Angular
    credentials: true,
  }),
)
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/taskflow')
  .then(() => console.log('✅ Conectado a MongoDB'))
  .catch(err => console.error('❌ Error conectando a MongoDB:', err))

// Rutas
app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)
app.use("/api/posts", postRoutes)
app.use('/api/auth', require('./routes/auth'))
app.use('/api/posts', require('./routes/posts'))
app.use('/api/users', require('./routes/users')) 

// Ruta de prueba
app.get("/api/test", (req, res) => {
  res.json({ message: "🚀 Backend funcionando correctamente!" })
})

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ message: "Error interno del servidor" })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`🌟 Servidor ejecutándose en puerto ${PORT}`)
})

