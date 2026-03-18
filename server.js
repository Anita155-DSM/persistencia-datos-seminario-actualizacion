import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 4000;

// Middleware para procesar JSON
app.use(express.json());

// Servir la carpeta 'public' (nuestro Frontend)
app.use(express.static(path.join(__dirname, 'public')));

// ==========================================
// BASE DE DATOS EN MEMORIA
// ==========================================
const db = {}; 

// ==========================================
// RUTAS DE LA API
// ==========================================

// Obtener los alumnos del cliente que hace la petición
app.get('/api/alumnos', (req, res) => {
    const clientId = req.headers['x-client-id'];
    
    if (!clientId) {
        return res.status(400).json({ error: 'Falta Client ID' });
    }

    res.json(db[clientId] || []);
});

// Guardar un nuevo alumno
app.post('/api/alumnos', (req, res) => {
    const clientId = req.headers['x-client-id'];
    const nuevoAlumno = req.body;

    if (!clientId) {
        return res.status(400).json({ error: 'Falta Client ID' });
    }

    if (!db[clientId]) {
        db[clientId] = [];
    }

    db[clientId].push(nuevoAlumno);
    
    res.status(201).json({ message: 'Alumno guardado con éxito' });
});

// Levantar el servidor
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`Para acceder desde otra PC en tu red, usa la IP de esta máquina (http://10.254.199.88/${PORT})`);
});