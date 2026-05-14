const Router = require('express')
const router = new Router()
const controller = require('../controllers/postController')
const authMiddleware = require('../middleware/authMiddleware')
const ownerMiddleware = require('../middleware/ownerMiddleware')

router.get('/', controller.getAll)
router.post('/', authMiddleware, controller.create)
router.put('/:id', [authMiddleware, ownerMiddleware], controller.update)
router.delete('/:id', [authMiddleware, ownerMiddleware], controller.delete)

module.exports = router