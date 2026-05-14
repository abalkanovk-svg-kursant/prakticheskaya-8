const Post = require('../models/Post')

module.exports = async function (req, res, next) {
    try {
        const userId = req.user.id
        const userRoles = req.user.roles
        const postId = req.params.id

        const post = await Post.findById(postId)
        if (!post) return res.status(404).json({message: "Пост не найден"})

        if (userRoles.includes('ADMIN') || post.author.toString() === userId) {
            return next()
        }

        return res.status(403).json({message: "Нет прав доступа к этому посту"})
    } catch (e) {
        return res.status(403).json({message: "Ошибка проверки авторства"})
    }
}