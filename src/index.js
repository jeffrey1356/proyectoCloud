const app = require('./config/server');
require('./app/rutas/mascota')(app);
const port = 9800;

app.listen(port, ()=>{
    console.log(`El servidor está ejecutando en el puerto ${port}`);
});