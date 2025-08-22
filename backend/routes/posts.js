const express = require('express')
const router = express.Router()
const Post = require('../models/Post')
const User = require('../models/User')
const auth = require('../middleware/auth')
const mongoose = require('mongoose')

// Obtener todos los posts con filtros
router.get('/', async (req, res) => {
  try {
    const { importancia, orden } = req.query
    console.log('📋 Filtros recibidos:', { importancia, orden })
    
    let filtro = { estado: 'publicado' }
    if (importancia && importancia !== 'todas') {
      filtro.importancia = importancia
    }
    
    let ordenamiento = { fechaCreacion: -1 } // Por defecto mas recientes
    if (orden === 'importancia') {
      ordenamiento = { prioridad: -1, fechaCreacion: -1 }
    } else if (orden === 'antiguo') {
      ordenamiento = { fechaCreacion: 1 }
    }
    
    console.log('🔍 Filtro aplicado:', filtro)
    console.log('📊 Ordenamiento:', ordenamiento)
    
    const posts = await Post.find(filtro)
      .populate('autorId', 'nombre email')
      .sort(ordenamiento)
      .limit(50)
    
    console.log(`✅ Se encontraron ${posts.length} posts`)
    res.json(posts)
  } catch (error) {
    console.error('❌ Error obteniendo posts:', error)
    res.status(500).json({ message: 'Error al obtener posts', error: error.message })
  }
})

// Ruta de estadisticas (DEBE IR ANTES DE /:id)
router.get('/estadisticas', auth, async (req, res) => {
  try {
    const userId = req.user.id
    console.log('📊 Obteniendo estadisticas para usuario:', userId)
    
    const usuario = await User.findById(userId)
    if (!usuario) {
      return res.status(404).json({ message: 'Usuario no encontrado' })
    }

    const totalPosts = await Post.countDocuments({ autorId: userId })
    const postsPublicados = await Post.countDocuments({ autorId: userId, estado: 'publicado' })
    const postsBorradores = await Post.countDocuments({ autorId: userId, estado: 'borrador' })
    
    if (totalPosts === 0) {
      const estadisticasVacias = {
        totalPosts: 0,
        postsPublicados: 0,
        postsBorradores: 0,
        totalLikes: 0,
        totalComentarios: 0,
        postsPorMes: [],
        postsPorImportancia: [],
        postMasPopular: null,
        promedioLikesPorPost: 0
      }
      return res.json(estadisticasVacias)
    }
    
    const postsPorImportancia = await Post.aggregate([
      { $match: { autorId: new mongoose.Types.ObjectId(userId) } },
      { $group: { _id: '$importancia', cantidad: { $sum: 1 } } }
    ])
    
    const postsConLikes = await Post.find({ autorId: userId })
    const totalLikes = postsConLikes.reduce((total, post) => total + (post.likes?.length || 0), 0)
    const totalComentarios = postsConLikes.reduce((total, post) => total + (post.comentarios?.length || 0), 0)
    
    const seiseMesesAtras = new Date()
    seiseMesesAtras.setMonth(seiseMesesAtras.getMonth() - 6)
    
    const postsPorMes = await Post.aggregate([
      {
        $match: {
          autorId: new mongoose.Types.ObjectId(userId),
          fechaCreacion: { $gte: seiseMesesAtras }
        }
      },
      {
        $group: {
          _id: {
            ano: { $year: "$fechaCreacion" },
            mes: { $month: "$fechaCreacion" }
          },
          cantidad: { $sum: 1 }
        }
      },
      { $sort: { "_id.ano": 1, "_id.mes": 1 } }
    ])
    
    const postMasPopular = postsConLikes.length > 0 
      ? postsConLikes.reduce((max, post) => 
          (post.likes?.length || 0) > (max.likes?.length || 0) ? post : max
        )
      : null
    
    const estadisticas = {
      totalPosts,
      postsPublicados,
      postsBorradores,
      totalLikes,
      totalComentarios,
      postsPorMes,
      postsPorImportancia,
      postMasPopular: postMasPopular ? {
        titulo: postMasPopular.titulo,
        likes: postMasPopular.likes?.length || 0
      } : null,
      promedioLikesPorPost: totalPosts > 0 ? (totalLikes / totalPosts).toFixed(1) : '0'
    }
    
    console.log('✅ Estadisticas calculadas:', estadisticas)
    res.json(estadisticas)
  } catch (error) {
    console.error('❌ Error en estadisticas:', error)
    res.status(500).json({ 
      message: 'Error al obtener estadisticas', 
      error: error.message
    })
  }
})

// Obtener posts del usuario autenticado
router.get('/mis-posts', auth, async (req, res) => {
  try {
    const posts = await Post.find({ autorId: req.user.id })
      .populate('autorId', 'nombre email')
      .sort({ fechaCreacion: -1 })
    
    res.json(posts)
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener tus posts', error: error.message })
  }
})

// Crear nuevo post
router.post('/', auth, async (req, res) => {
  try {
    const { titulo, contenido, importancia, prioridad, tags } = req.body
    console.log('📝 Creando nuevo post:', { titulo, contenido, importancia, tags })
    
    const usuario = await User.findById(req.user.id)
    if (!usuario) {
      return res.status(404).json({ message: 'Usuario no encontrado' })
    }

    const importanciasValidas = ['baja', 'media', 'alta', 'urgente']
    const importanciaFinal = importanciasValidas.includes(importancia) ? importancia : 'media'
    
    const mapaPrioridad = { 'baja': 1, 'media': 3, 'alta': 4, 'urgente': 5 }
    const prioridadFinal = prioridad || mapaPrioridad[importanciaFinal]

    const nuevoPost = new Post({
      titulo,
      contenido,
      autor: usuario.nombre,
      autorId: usuario._id,
      importancia: importanciaFinal,
      prioridad: prioridadFinal,
      tags: tags || [],
      fechaCreacion: new Date(),
      fechaActualizacion: new Date(),
      likes: [],
      comentarios: []
    })

    const postGuardado = await nuevoPost.save()
    await postGuardado.populate('autorId', 'nombre email')
    
    console.log('✅ Post creado exitosamente:', postGuardado._id)
    res.status(201).json(postGuardado)
  } catch (error) {
    console.error('❌ Error creando post:', error)
    res.status(400).json({ message: 'Error al crear post', error: error.message })
  }
})

// Dar like a un post
router.post('/:id/like', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
    if (!post) {
      return res.status(404).json({ message: 'Post no encontrado' })
    }
    
    const userId = req.user.id
    const yaLikeado = post.likes.some(like => like.usuario.toString() === userId)
    
    console.log('❤️ Toggle like:', { postId: req.params.id, userId, yaLikeado })
    
    if (yaLikeado) {
      // Quitar like
      post.likes = post.likes.filter(like => like.usuario.toString() !== userId)
    } else {
      // Agregar like
      post.likes.push({ usuario: userId, fecha: new Date() })
    }
    
    await post.save()
    
    const response = { 
      likes: post.likes.length, 
      yaLikeado: !yaLikeado 
    }
    
    console.log('✅ Like actualizado:', response)
    res.json(response)
  } catch (error) {
    console.error('❌ Error en like:', error)
    res.status(500).json({ message: 'Error al dar like', error: error.message })
  }
})

// Obtener un post especifico
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('autorId', 'nombre email')
    
    if (!post) {
      return res.status(404).json({ message: 'Post no encontrado' })
    }
    
    res.json(post)
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener el post', error: error.message })
  }
})

// Actualizar post
router.put('/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
    
    if (!post) {
      return res.status(404).json({ message: 'Post no encontrado' })
    }
    
    if (post.autorId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'No tienes permisos para editar este post' })
    }
    
    const { titulo, contenido, importancia, prioridad, tags, estado } = req.body
    
    const importanciasValidas = ['baja', 'media', 'alta', 'urgente']
    if (importancia && importanciasValidas.includes(importancia)) {
      post.importancia = importancia
    }
    
    post.titulo = titulo || post.titulo
    post.contenido = contenido || post.contenido
    post.prioridad = prioridad || post.prioridad
    post.tags = tags || post.tags
    post.estado = estado || post.estado
    post.fechaActualizacion = new Date()
    
    const postActualizado = await post.save()
    await postActualizado.populate('autorId', 'nombre email')
    
    res.json(postActualizado)
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar post', error: error.message })
  }
})

// Eliminar post
router.delete('/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
    
    if (!post) {
      return res.status(404).json({ message: 'Post no encontrado' })
    }
    
    if (post.autorId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'No tienes permisos para eliminar este post' })
    }
    
    await Post.findByIdAndDelete(req.params.id)
    res.json({ message: 'Post eliminado correctamente' })
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar post', error: error.message })
  }
})

module.exports = router