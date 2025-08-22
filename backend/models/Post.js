const mongoose = require('mongoose')

const postSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  contenido: {
    type: String,
    required: true,
    trim: true,
    maxlength: 5000
  },
  autor: {
    type: String,
    required: true
  },
  autorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  fechaCreacion: {
    type: Date,
    default: Date.now
  },
  fechaActualizacion: {
    type: Date,
    default: Date.now
  },
  importancia: {
    type: String,
    enum: ['baja', 'media', 'alta', 'urgente'],
    default: 'media'
  },
  prioridad: {
    type: Number,
    min: 1,
    max: 5,
    default: 3
  },
  tags: [{
    type: String,
    trim: true
  }],
  estado: {
    type: String,
    enum: ['borrador', 'publicado', 'archivado'],
    default: 'publicado'
  },
  likes: [{
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    fecha: {
      type: Date,
      default: Date.now
    }
  }],
  comentarios: [{
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    nombre: String,
    contenido: String,
    fecha: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
})

// Middleware para actualizar fechaActualizacion
postSchema.pre('save', function(next) {
  if (this.isModified() && !this.isNew) {
    this.fechaActualizacion = new Date()
  }
  next()
})

module.exports = mongoose.model('Post', postSchema)