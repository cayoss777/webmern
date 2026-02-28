const express = require("express");

//const multer = require('multer');
//const upload = multer({ dest: './uploads/' }); // carpeta donde se guardan los archivos

const multiparty = require('connect-multiparty');
const md_upload =multiparty({uploadDir:"./uploads/avatar"});
//const md_upload = multipart({ uploadDir: './uploads' });

const UserController = require("../controllers/user");
const md_auth=require("../middlewares/authenticated");


const api = express.Router();

api.get("/user/me",[md_auth.asureAuth], UserController.getMe);
api.get("/users",[md_auth.asureAuth], UserController.getUsers);
//api.get("/user",[md_auth.asureAuth,md_upload], UserController.createUser);
api.post("/user", [md_auth.asureAuth, md_upload], UserController.createUser);


module.exports = api;
