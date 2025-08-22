const express = require("express")
const jwt = require("jsonwebtoken")
const { body, validationResult } = require("express-validator")
const User = require("../models/User")

const router = express.Router()

// Registro de usuario
router.post(
  "/register",
  [
    body("nombre").notEmpty().withMessage("El nombre es requerido"),
    body("email").isEmail().withMessage("Email inválido"),
    body("password").isLength({ min: 6 }).withMessage("La contraseña debe tener al menos 6 caracteres"),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
      }

      const { nombre, email, password, telefono, fechaNacimiento } = req.body

      // Verificar si el usuario ya existe
      const existingUser = await User.findOne({ email })
      if (existingUser) {
        return res.status(400).json({ message: "El usuario ya existe" })
      }

      // Crear nuevo usuario
      const user = new User({
        nombre,
        email,
        password,
        telefono,
        fechaNacimiento,
      })

      await user.save()

      // Generar token
      const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "24h" })

      res.status(201).json({
        message: "Usuario registrado exitosamente",
        token,
        user: {
          id: user._id,
          nombre: user.nombre,
          email: user.email,
        },
      })
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error interno del servidor" })
    }
  },
)

// Login de usuario
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Email inválido"),
    body("password").notEmpty().withMessage("La contraseña es requerida"),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
      }

      const { email, password } = req.body

      // Buscar usuario
      const user = await User.findOne({ email })
      if (!user) {
        return res.status(400).json({ message: "Credenciales inválidas" })
      }

      // Verificar contraseña
      const isMatch = await user.comparePassword(password)
      if (!isMatch) {
        return res.status(400).json({ message: "Credenciales inválidas" })
      }

      // Generar token
      const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "24h" })

      res.json({
        message: "Login exitoso",
        token,
        user: {
          id: user._id,
          nombre: user.nombre,
          email: user.email,
        },
      })
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error interno del servidor" })
    }
  },
)

module.exports = router
