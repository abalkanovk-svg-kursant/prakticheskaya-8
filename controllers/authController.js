const User = require('../models/User')
const Role = require('../models/Role')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const {secret} = require("../config")

const generateAccessToken = (id, roles, username) => {
    const payload = { id, roles, username }
    return jwt.sign(payload, secret, {expiresIn: "24h"})
}

class authController {
    async registration(req, res) {
        try {
            const {username, password} = req.body
            const candidate = await User.findOne({username})
            if (candidate) return res.status(400).json({message: "Это имя уже занято"})
            
            const hashPassword = bcrypt.hashSync(password, 7);
            const userRole = await Role.findOne({value: "USER"})
            if (!userRole) {
                 const newRole = new Role({value: "USER"})
                 await newRole.save()
            }
            const user = new User({username, password: hashPassword, roles: ["USER"]})
            await user.save()
            return res.json({message: "Регистрация прошла успешно!"})
        } catch (e) { res.status(400).json({message: 'Ошибка регистрации'}) }
    }

    async login(req, res) {
        try {
            const {username, password} = req.body
            const user = await User.findOne({username})
            if (!user) return res.status(400).json({message: `Пользователь ${username} не найден`})
            
            const validPassword = bcrypt.compareSync(password, user.password)
            if (!validPassword) return res.status(400).json({message: `Неверный пароль`})
            
            const token = generateAccessToken(user._id, user.roles, user.username)
            return res.json({token})
        } catch (e) { res.status(400).json({message: 'Ошибка логина'}) }
    }
}

module.exports = new authController()