const express = require('express')
const router = express.Router()
const User = require('../models/User')
const auth = require('../middleware/auth')
const bcrypt = require('bcryptjs')

// ✅ RUTA PARA ACTUALIZAR PERFIL
router.put('/profile', auth, async (req, res) => {
  try {
    const { nombre, email, telefono, fechaNacimiento } = req.body
    const userId = req.user.userId

    console.log('🔄 Actualizando perfil del usuario:', userId)
    console.log('📝 Datos recibidos:', req.body)

    // Verificar si el email ya existe (si se está cambiando)
    if (email) {
      const existingUser = await User.findOne({ 
        email: email, 
        _id: { $ne: userId } 
      })
      
      if (existingUser) {
        return res.status(400).json({ 
          message: 'El email ya está en uso por otro usuario' 
        })
      }
    }

    // Actualizar el usuario
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        $set: {
          nombre: nombre,
          email: email,
          telefono: telefono,
          fechaNacimiento: fechaNacimiento
        }
      },
      { 
        new: true,
        runValidators: true
      }
    ).select('-password')

    if (!updatedUser) {
      return res.status(404).json({ message: 'Usuario no encontrado' })
    }

    console.log('✅ Perfil actualizado:', updatedUser)

    res.json(updatedUser)
  } catch (error) {
    console.error('❌ Error actualizando perfil:', error)
    res.status(500).json({ 
      message: 'Error interno del servidor',
      error: error.message 
    })
  }
})

// ✅ RUTA PARA CAMBIAR CONTRASEÑA
router.put('/change-password', auth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body
    const userId = req.user.userId

    // Buscar el usuario
    const user = await User.findById(userId)
    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' })
    }

    // Verificar contraseña actual
    const isValidPassword = await bcrypt.compare(currentPassword, user.password)
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Contraseña actual incorrecta' })
    }

    // Encriptar nueva contraseña
    const saltRounds = 10
    const hashedNewPassword = await bcrypt.hash(newPassword, saltRounds)

    // Actualizar contraseña
    await User.findByIdAndUpdate(userId, {
      $set: { password: hashedNewPassword }
    })

    console.log('✅ Contraseña actualizada para usuario:', userId)

    res.json({ message: 'Contraseña actualizada correctamente' })
  } catch (error) {
    console.error('❌ Error cambiando contraseña:', error)
    res.status(500).json({ 
      message: 'Error interno del servidor',
      error: error.message 
    })
  }
})

// ✅ RUTA PARA OBTENER PERFIL ACTUAL
router.get('/profile', auth, async (req, res) => {
  try {
    const userId = req.user.userId

    const user = await User.findById(userId).select('-password')
    
    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' })
    }

    res.json(user)
  } catch (error) {
    console.error('❌ Error obteniendo perfil:', error)
    res.status(500).json({ 
      message: 'Error interno del servidor',
      error: error.message 
    })
  }
})

// ✅ RUTA PARA ELIMINAR CUENTA
router.delete('/account', auth, async (req, res) => {
  try {
    const userId = req.user.userId

    // Aquí también deberías eliminar todos los posts del usuario
    // const Post = require('../models/Post')
    // await Post.deleteMany({ autorId: userId })

    await User.findByIdAndDelete(userId)

    console.log('🗑️ Cuenta eliminada:', userId)

    res.json({ message: 'Cuenta eliminada correctamente' })
  } catch (error) {
    console.error('❌ Error eliminando cuenta:', error)
    res.status(500).json({ 
      message: 'Error interno del servidor',
      error: error.message 
    })
  }
})

module.exports = router