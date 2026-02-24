const mongoose = require("mongoose");
const app = require("./App");
const {
  DB_USER,
  DB_PASSWORD,
  DB_HOST,
  IP_SERVER,
  API_VERSION,
} = require("./constante");

const PORT = process.env.POST || 3977;

 const connectDB = async () => {
        try {
        
              await mongoose.connect(`mongodb+srv://${DB_USER}:${DB_PASSWORD}@${DB_HOST}/`)

            //  await mongoose.connect(`mongodb://claudios:claudios123@web-mongo.quoxxjn.mongodb.net:27017/bd-mern?ssl=true&replicaSet=atlas-xyz&authSource=admin`)
      
          console.log('La conexión con la base de datos ha sido exitosa.');
          app.listen(PORT,()=>{
            console.log("###          ##################3   ####");
          console.log("### API   REST  con EXPRESS ####");
          console.log(`http://${IP_SERVER}:${PORT}/api/${API_VERSION}/`);
        });
        } catch (err) {
          console.log('Error al conectar a la base de datos', err);
        }
      }
      
      connectDB()