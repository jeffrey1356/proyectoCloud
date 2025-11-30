module.exports = (app) => {
    app.get('/inicio', (req, res) => {
        res.json({saludo: "hola", nombre: "mundo"})
    })

    app.post('/inicio/:nombre', (req, res) => {
        const nombre = req.params.nombre;
        res.json({saludo: `hola ${nombre}`})
    })
}