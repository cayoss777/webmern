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

  // 1. Lógica de la Contraseña (Password)
  if (userData.password) {
    const salt = bcrypt.genSaltSync(10);
    const hashPassword = bcrypt.hashSync(userData.password, salt);
    userData.password = hashPassword;
  } else {
    delete userData.password;
  }

  // 2. Lógica de la Imagen (Avatar)
  if (req.files.avatar) { 
    const imagePath = image.getFilePath(req.files.avatar);
    // AQUÍ ESTABA EL ERROR: debe ser userData.avatar, no user.avatar
    userData.avatar = imagePath; 
  }

  // 3. Guardar en la base de datos
  try {
    await User.findByIdAndUpdate({ _id: id }, userData);
    res.status(200).send({ msg: "Actualizacion correcta" });
  } catch (error) {
    res.status(400).send({ msg: "Error al actualizar el usuario" });
  }
}
async function deleteUser(req, res) {
  const { id } = req.params;

  try {
    // Esperamos a que Mongoose encuentre y elimine al usuario por su ID
    await User.findByIdAndDelete(id);
    
    // Si todo va bien, enviamos el mensaje de éxito
    res.status(200).send({ msg: "Usuario eliminado" });
  } catch (error) {
    // Si ocurre un fallo en la base de datos, lo atrapamos aquí
    res.status(400).send({ msg: "Error al eliminar el usuario" });
  }
}
module.exports = {
  getMe,
  getUsers,
  createUser,
  updateUser,
  deleteUser,
};
