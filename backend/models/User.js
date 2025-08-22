const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  telefono: {
    type: String,
    required: false,  // ✅ Campo opcional
    trim: true
  },
  fechaNacimiento: {
    type: String,     // ✅ Campo opcional como string
    required: false
  },
  fechaRegistro: {
    type: Date,
    default: Date.now
  },
  avatar: {
    type: String,
    required: false
  },
  rol: {
    type: String,
    enum: ['usuario', 'admin'],
    default: 'usuario'
  },
  activo: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
})

module.exports = mongoose.model('User', userSchema)