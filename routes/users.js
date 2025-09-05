const express = require('express');
const router = express.Router();

// Simulando um banco de dados em memória
let users = [
    { id: 1, name: 'João Silva', email: 'joao@email.com', age: 30 },
    { id: 2, name: 'Maria Santos', email: 'maria@email.com', age: 25 },
    { id: 3, name: 'Pedro Costa', email: 'pedro@email.com', age: 35 }
];

let nextId = 4;

// GET /api/users - Listar todos os usuários
router.get('/', (req, res) => {
    res.json({
        success: true,
        data: users,
        total: users.length
    });
});

// GET /api/users/:id - Buscar usuário por ID
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);
    
    if (!user) {
        return res.status(404).json({
            success: false,
            error: 'Usuário não encontrado'
        });
    }
    
    res.json({
        success: true,
        data: user
    });
});

// POST /api/users - Criar novo usuário
router.post('/', (req, res) => {
    const { name, email, age } = req.body;
    
    // Validação básica
    if (!name || !email) {
        return res.status(400).json({
            success: false,
            error: 'Nome e email são obrigatórios'
        });
    }
    
    // Verificar se email já existe
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        return res.status(400).json({
            success: false,
            error: 'Email já está em uso'
        });
    }
    
    const newUser = {
        id: nextId++,
        name,
        email,
        age: age || null
    };
    
    users.push(newUser);
    
    res.status(201).json({
        success: true,
        data: newUser,
        message: 'Usuário criado com sucesso'
    });
});

// PUT /api/users/:id - Atualizar usuário completo
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, email, age } = req.body;
    
    const userIndex = users.findIndex(u => u.id === id);
    
    if (userIndex === -1) {
        return res.status(404).json({
            success: false,
            error: 'Usuário não encontrado'
        });
    }
    
    // Validação básica
    if (!name || !email) {
        return res.status(400).json({
            success: false,
            error: 'Nome e email são obrigatórios'
        });
    }
    
    // Verificar se email já existe (exceto para o próprio usuário)
    const existingUser = users.find(u => u.email === email && u.id !== id);
    if (existingUser) {
        return res.status(400).json({
            success: false,
            error: 'Email já está em uso'
        });
    }
    
    users[userIndex] = {
        id,
        name,
        email,
        age: age || null
    };
    
    res.json({
        success: true,
        data: users[userIndex],
        message: 'Usuário atualizado com sucesso'
    });
});

// PATCH /api/users/:id - Atualizar usuário parcial
router.patch('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const updates = req.body;
    
    const userIndex = users.findIndex(u => u.id === id);
    
    if (userIndex === -1) {
        return res.status(404).json({
            success: false,
            error: 'Usuário não encontrado'
        });
    }
    
    // Verificar se email já existe (se estiver sendo atualizado)
    if (updates.email) {
        const existingUser = users.find(u => u.email === updates.email && u.id !== id);
        if (existingUser) {
            return res.status(400).json({
                success: false,
                error: 'Email já está em uso'
            });
        }
    }
    
    // Atualizar apenas os campos fornecidos
    users[userIndex] = { ...users[userIndex], ...updates };
    
    res.json({
        success: true,
        data: users[userIndex],
        message: 'Usuário atualizado com sucesso'
    });
});

// DELETE /api/users/:id - Deletar usuário
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === id);
    
    if (userIndex === -1) {
        return res.status(404).json({
            success: false,
            error: 'Usuário não encontrado'
        });
    }
    
    const deletedUser = users.splice(userIndex, 1)[0];
    
    res.json({
        success: true,
        data: deletedUser,
        message: 'Usuário deletado com sucesso'
    });
});

module.exports = router;