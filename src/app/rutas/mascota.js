const pool = require('../../config/database');
module.exports = (app) => {

    app.get('/mascota', async (req, res) => {
        let conn = null;
        try {
            conn = await pool.getConnection();
            const rows = await conn.query('SELECT NOMBRE, RAZA FROM MASCOTA');
            res.json({status: 0, 
                mensaje: 'Datos obtenidos satisfactoriamente', 
                data : rows});
        } catch (error) {
            res.status(500).json({status: 1, mensaje:`Error en query ${error}`});
        } finally {
            if (conn) conn.release();
        }

    }); 

    app.get('/mascota/:id', async (req, res) => {
        let conn = null;
        try {
            conn = await pool.getConnection();
            const rows = await conn.query('SELECT ID, NOMBRE, RAZA FROM MASCOTA WHERE ID = ?', [req.params.id]);
            if (rows.length === 0) {
                res.json({status: 1, mensaje: "No se encontraron datos"});
            } else {
                res.json({status: 0,
                    mensaje: "Dato obtenido", data: rows[0]});
            }
        } catch (error) {
            res.status(500).json({error: error});
        } finally {
            if (conn) conn.release();
        }

    });

    app.post('/mascota', async (req, res) => {
        let conn = null;
        try{
            conn = await pool.getConnection(); 
            await conn.query(`INSERT INTO MASCOTA(NOMBRE, RAZA) values ('${req.body.nombre}','${req.body.raza}')`);
            res.json({status:0, mensaje: 'Dato insertado satisfactoriamente'});
        }catch(error){
            res.json({status:1, mensaje: `Error en query ${error} `});
        }finally{
            if (conn) conn.release();
        }
    });

    app.put('/mascota/:id', async (req, res) => {
        let conn = null;
        try {
            conn = await pool.getConnection();
            await conn.query(`UPDATE MASCOTA SET NOMBRE = '${req.body.nombre}', RAZA = '${req.body.raza}' WHERE ID = ${req.params.id}`);
            res.json({status: 0, mensaje: 'Dato actualizado satisfactoriamente'});
        } catch (error) {
            res.status(500).json({status: 1, mensaje: `Error en query ${error}`});
        } finally {
            if (conn) conn.release();
        }
    });

    app.delete('/mascota/:id', async (req, res) => {
        let conn = null;
        try {
            conn = await pool.getConnection();
            await conn.query(`DELETE FROM MASCOTA WHERE id = ${req.params.id}`);
            res.json({status: 0, mensaje: 'Dato eliminado satisfactoriamente'});
        } catch (error) {
            res.status(500).json({status: 1, mensaje: `Error en query ${error}`});
        } finally {
            if (conn) conn.release();
        }
    });
}