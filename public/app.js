// ==========================================
// MÓDULO DE IDENTIFICACIÓN (CLIENTE)
// ==========================================
const AuthModule = {
    getClientId() {
        let clientId = localStorage.getItem('clientId');
        if (!clientId) {
            // Genera un ID único para esta computadora/navegador
            clientId = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2);
            localStorage.setItem('clientId', clientId);
        }
        return clientId;
    }
};

// ==========================================
// MÓDULO DE API (COMUNICACIÓN CON BACKEND)
// ==========================================
const ApiModule = {
    clientId: AuthModule.getClientId(),
    headers() {
        return {
            'Content-Type': 'application/json',
            'X-Client-ID': this.clientId // Enviamos el ID en cada petición
        };
    },
    async getStudents() {
        const response = await fetch('/api/alumnos', { headers: this.headers() });
        return await response.json();
    },
    async saveStudent(student) {
        const response = await fetch('/api/alumnos', {
            method: 'POST',
            headers: this.headers(),
            body: JSON.stringify(student)
        });
        return await response.json();
    }
};

// ==========================================
// MÓDULO DE INTERFAZ (UI Y DOM)
// ==========================================
const UIModule = {
    form: document.getElementById('studentForm'),
    tableBody: document.querySelector('#studentsTable tbody'),

    init() {
        this.form.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleSubmit();
        });
        this.loadAndRender();
    },

    async handleSubmit() {
        const newStudent = {
            nombre: document.getElementById('nombre').value,
            edad: parseInt(document.getElementById('edad').value),
            nota: parseFloat(document.getElementById('nota').value)
        };

        await ApiModule.saveStudent(newStudent);
        this.form.reset();
        
        // "Recarga" los datos solicitándolos de nuevo al servidor
        await this.loadAndRender(); 
    },

    async loadAndRender() {
        let students = await ApiModule.getStudents();
        
        // ORDENAMIENTO: Por nota (descendente) y luego por nombre (alfabético)
        students.sort((a, b) => {
            if (b.nota !== a.nota) {
                return b.nota - a.nota; 
            }
            return a.nombre.localeCompare(b.nombre);
        });

        this.renderTable(students);
    },

    renderTable(students) {
        this.tableBody.innerHTML = '';
        students.forEach(student => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${student.nombre}</td>
                <td>${student.edad}</td>
                <td>${student.nota}</td>
            `;
            this.tableBody.appendChild(row);
        });
    }
};

// Iniciar la aplicación
document.addEventListener('DOMContentLoaded', () => UIModule.init());