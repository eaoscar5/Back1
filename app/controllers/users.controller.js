const UsersService = require("../services/users.services");

exports.createUser = async (req, res) => {
    try {
        const newUser = await UsersService.createUser(req.body);
        res.status(201).json({ message: "Usuario registrado correctamente", data: newUser });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createTeacher = async (req, res) => {
    try {
        const newTeacher = await UsersService.createTeacher(req.body);
        res.status(201).json({ message: "Profesor registrado correctamente", data: newTeacher });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const users = await UsersService.getUsers(req.query);
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateUser = async (req, res) => {
    try {
        const updatedUser = await UsersService.updateUser(req.params.id, req.body);
        res.status(200).json({
            message: "Usuario actualizado correctamente",
            data: updatedUser
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateUserStatus = async (req, res) => {
    try {
        const result = await UsersService.updateUserStatus(req.body.userId, req.body.newStatus);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
