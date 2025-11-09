const bcrypt = require("bcryptjs");
const User = require("../models/user");

async function register(req, res) {
  try {
    const { firstname, lastname, email, password } = req.body;

    if (!email) {
      return res.status(400).send({ msg: "El email es obligatorio" });
    }
    if (!password) {
      return res.status(400).send({ msg: "La contraseña es obligatoria" });
    }

    // Crear nuevo usuario
    const user = new User({
      firstname,
      lastname,
      email: email.toLowerCase(),
      role: "user",
      active: false,
    });

    // Encriptar contraseña
    const salt = bcrypt.genSaltSync(10);
    const hashPassword = bcrypt.hashSync(password, salt);
    user.password = hashPassword;

    // Guardar usuario en MongoDB (sin callback)
    const userStorage = await user.save();

    console.log(userStorage); // solo para depurar
    res.status(200).send(userStorage);

  } catch (error) {
    console.error(error);
    res.status(400).send({
      msg: "Error al crear el usuario",
      error: error.message,
    });
  }
}

module.exports = {
  register,
};
