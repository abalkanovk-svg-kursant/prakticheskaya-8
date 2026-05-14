const Post = require('../models/Post')

class postController {
    async create(req, res) {
        try {
            const {title, content} = req.body
            const post = new Post({
                title, 
                content, 
                author: req.user.id, 
                authorName: req.user.username
            })
            await post.save()
            res.status(201).json(post)
        } catch (e) { res.status(400).json({message: 'Ошибка при создании поста'}) }
    }

    async getAll(req, res) {
        try {
            const posts = await Post.find()
            res.json(posts)
        } catch (e) { res.status(400).json({message: 'Ошибка при получении постов'}) }
    }

    async update(req, res) {
        try {
            const {title, content} = req.body
            const post = await Post.findByIdAndUpdate(req.params.id, {title, content}, {new: true})
            res.json({message: "Пост обновлен", post})
        } catch (e) { res.status(400).json({message: 'Ошибка при обновлении'}) }
    }

    async delete(req, res) {
        try {
            await Post.findByIdAndDelete(req.params.id)
            res.json({message: "Пост удален"})
        } catch (e) { res.status(400).json({message: 'Ошибка при удалении'}) }
    }
}

module.exports = new postController()