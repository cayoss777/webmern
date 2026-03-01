const bcrypt=require("bcryptjs");
const User = require('../models/user');
const image=require("../utils/image");
async function getMe(req, res) {
  //console.log(req.headers.authorization);
  //console.log(req.user);

  //res.status(200).send({ msg: "OK" });
  const { user_id } = req.user;
  const response = await User.findById(user_id);
  if (!response) {
    res.status(400).send({ msg: "No se ha encontrado usuario" });
  } else {
    res.status(200).send(response);
  }
}
async function getUsers(req, res) {
  const { active } = req.query;

  //console.log("active->",active);
  let response = null;

  if (active === undefined) {
    response = await User.find();
  } else {
    response = await User.find({ active });
  }

  res.status(200).send(response);
}
async function createUser(req, res) {
  const { password } = req.body;
  const user = new User({ ...req.body, active: false });

  const salt = bcrypt.genSaltSync(10);
  const hashPassword = bcrypt.hashSync(password, salt); 
  user.password = hashPassword;
  if (req.files.avatar) {
    const imagePath=image.getFilePath(req.files.avatar);
    user.avatar=imagePath
  }
  try {
    // Usamos 'await' para esperar a que Mongoose guarde el usuario
    const userStored = await user.save();
    res.status(201).send(userStored);
  } catch (error) {
    // Si hay algún error (ej. correo duplicado), cae aquí
    res.status(400).send({ msg: "Error al crear el usuario", error: error.message }); 
  }
}
async function updateUser(req, res) {
  const { id } = req.params;
  const userData = req.body;

  // Password
  // Avatar

  try {
    // Le decimos a Node que espere (await) a que Mongoose actualice el usuario
    await User.findByIdAndUpdate({ _id: id }, userData);
    
    // Si todo sale bien, enviamos la respuesta de éxito
    res.status(200).send({ msg: "Actualizacion correcta" });
  } catch (error) {
    // Si la base de datos falla, capturamos el error aquí
    res.status(400).send({ msg: "Error al actualizar el usuario" });
  }
}
module.exports = {
  getMe,
  getUsers,
  createUser,
  updateUser,
};
