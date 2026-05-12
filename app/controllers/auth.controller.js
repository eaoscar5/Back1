const authService = require("../services/auth.services");

exports.loginAuth = async (req, res) => {
  try {
    const { credencial, password } = req.body;
    const result = await authService.loginAuth(credencial, password);
    return res.send(result);
  } catch (error) {
    // Se asigna un código de estado según el error (puedes personalizar esta lógica)
    const statusCode = error.message.toLowerCase().includes("fallida") ? 401 : 400;
    return res.status(statusCode).send({ message: error.message });
  }
};

exports.createAuth = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).send({ message: "Correo electrónico y contraseña requeridos" });
    }
    const result = await authService.createAuth(req.params.document, req.body);
    return res.send(result);
  } catch (error) {
    return res.status(400).send({ message: error.message });
  }
};

exports.accessToken = async (req, res) => {
  try {
    const { access_token } = req.body;
    if (!access_token) {
      return res.status(400).send({ message: "Access Token es requerido" });
    }
    const user = await authService.getUserFromAccessToken(req.params.document, access_token);
    return res.send(user);
  } catch (error) {
    return res.status(400).send({ message: error.message });
  }
};

exports.refreshToken = async (req, res) => {
  try {
    const { refresh_token } = req.body;
    if (!refresh_token) {
      return res.status(400).send({ message: "Refresh Token es requerido" });
    }
    const tokens = await authService.refreshToken(refresh_token);
    return res.send(tokens);
  } catch (error) {
    return res.status(400).send({ message: error.message });
  }
};