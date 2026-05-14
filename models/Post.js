const {Schema, model} = require('mongoose')

const Post = new Schema({
    title: {type: String, required: true},
    content: {type: String, required: true},
    author: {type: Schema.Types.ObjectId, ref: 'User', required: true},
    authorName: {type: String}
})

module.exports = model('Post', Post)