let jwt = require('jsonwebtoken')
let userController = require('../controllers/users')
module.exports = {
    checkLogin: async function (req, res, next) {
        try {
            let token
            if (req.cookies.token) {
                token = req.cookies.token
            } else {
                token = req.headers.authorization;
                if (!token || !token.startsWith("Bearer")) {
                    res.status(403).send({ message: "ban chua dang nhap" })
                    return;
                }
                token = token.split(' ')[1];
            }
            let result = jwt.verify(token, 'secret');
            if (result && result.exp * 1000 > Date.now()) {
                req.userId = result.id;
                next();
            } else {
                res.status(403).send({ message: "ban chua dang nhap" })
            }
        } catch (error) {
            res.status(403).send({ message: "ban chua dang nhap" })
        }
    },
    checkRole: function (...requiredRole) {
        return async function (req, res, next) {
            let userId = req.userId;
            let user = await userController.FindUserById(userId);
            if (!user || !user.role || !user.role.name) {
                return res.status(403).send({ message: "ban khong co quyen" });
            }
            let currentRole = String(user.role.name).toUpperCase();
            let acceptedRoles = requiredRole.map((role) => String(role).toUpperCase());
            if (acceptedRoles.includes(currentRole)) {
                next();
            } else {
                res.status(403).send({ message: "ban khong co quyen" });
            }
        }
    }
}
