const express = require('express');
const router = express.Router();

// Simulando um banco de dados em memória
let products = [
    { id: 1, name: 'Notebook Dell', price: 2500.00, category: 'Eletrônicos', stock: 10 },
    { id: 2, name: 'Mouse Logitech', price: 89.90, category: 'Periféricos', stock: 25 },
    { id: 3, name: 'Teclado Mecânico', price: 299.99, category: 'Periféricos', stock: 15 },
    { id: 4, name: 'Monitor 24"', price: 899.00, category: 'Eletrônicos', stock: 8 }
];

let nextId = 5;

// GET /api/products - Listar todos os produtos
router.get('/', (req, res) => {
    const { category, minPrice, maxPrice } = req.query;
    let filteredProducts = [...products];
    
    // Filtrar por categoria
    if (category) {
        filteredProducts = filteredProducts.filter(p => 
            p.category.toLowerCase().includes(category.toLowerCase())
        );
    }
    
    // Filtrar por preço mínimo
    if (minPrice) {
        filteredProducts = filteredProducts.filter(p => p.price >= parseFloat(minPrice));
    }
    
    // Filtrar por preço máximo
    if (maxPrice) {
        filteredProducts = filteredProducts.filter(p => p.price <= parseFloat(maxPrice));
    }
    
    res.json({
        success: true,
        data: filteredProducts,
        total: filteredProducts.length,
        filters: { category, minPrice, maxPrice }
    });
});

// GET /api/products/:id - Buscar produto por ID
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const product = products.find(p => p.id === id);
    
    if (!product) {
        return res.status(404).json({
            success: false,
            error: 'Produto não encontrado'
        });
    }
    
    res.json({
        success: true,
        data: product
    });
});

// POST /api/products - Criar novo produto
router.post('/', (req, res) => {
    const { name, price, category, stock } = req.body;
    
    // Validação básica
    if (!name || !price || !category) {
        return res.status(400).json({
            success: false,
            error: 'Nome, preço e categoria são obrigatórios'
        });
    }
    
    if (price <= 0) {
        return res.status(400).json({
            success: false,
            error: 'Preço deve ser maior que zero'
        });
    }
    
    // Verificar se produto já existe
    const existingProduct = products.find(p => 
        p.name.toLowerCase() === name.toLowerCase()
    );
    if (existingProduct) {
        return res.status(400).json({
            success: false,
            error: 'Produto com este nome já existe'
        });
    }
    
    const newProduct = {
        id: nextId++,
        name,
        price: parseFloat(price),
        category,
        stock: stock || 0
    };
    
    products.push(newProduct);
    
    res.status(201).json({
        success: true,
        data: newProduct,
        message: 'Produto criado com sucesso'
    });
});

// PUT /api/products/:id - Atualizar produto completo
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, price, category, stock } = req.body;
    
    const productIndex = products.findIndex(p => p.id === id);
    
    if (productIndex === -1) {
        return res.status(404).json({
            success: false,
            error: 'Produto não encontrado'
        });
    }
    
    // Validação básica
    if (!name || !price || !category) {
        return res.status(400).json({
            success: false,
            error: 'Nome, preço e categoria são obrigatórios'
        });
    }
    
    if (price <= 0) {
        return res.status(400).json({
            success: false,
            error: 'Preço deve ser maior que zero'
        });
    }
    
    // Verificar se produto já existe (exceto para o próprio produto)
    const existingProduct = products.find(p => 
        p.name.toLowerCase() === name.toLowerCase() && p.id !== id
    );
    if (existingProduct) {
        return res.status(400).json({
            success: false,
            error: 'Produto com este nome já existe'
        });
    }
    
    products[productIndex] = {
        id,
        name,
        price: parseFloat(price),
        category,
        stock: stock || 0
    };
    
    res.json({
        success: true,
        data: products[productIndex],
        message: 'Produto atualizado com sucesso'
    });
});

// PATCH /api/products/:id - Atualizar produto parcial
router.patch('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const updates = req.body;
    
    const productIndex = products.findIndex(p => p.id === id);
    
    if (productIndex === -1) {
        return res.status(404).json({
            success: false,
            error: 'Produto não encontrado'
        });
    }
    
    // Validar preço se estiver sendo atualizado
    if (updates.price && updates.price <= 0) {
        return res.status(400).json({
            success: false,
            error: 'Preço deve ser maior que zero'
        });
    }
    
    // Verificar se produto já existe (se nome estiver sendo atualizado)
    if (updates.name) {
        const existingProduct = products.find(p => 
            p.name.toLowerCase() === updates.name.toLowerCase() && p.id !== id
        );
        if (existingProduct) {
            return res.status(400).json({
                success: false,
                error: 'Produto com este nome já existe'
            });
        }
    }
    
    // Converter preço para float se fornecido
    if (updates.price) {
        updates.price = parseFloat(updates.price);
    }
    
    // Atualizar apenas os campos fornecidos
    products[productIndex] = { ...products[productIndex], ...updates };
    
    res.json({
        success: true,
        data: products[productIndex],
        message: 'Produto atualizado com sucesso'
    });
});

// DELETE /api/products/:id - Deletar produto
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const productIndex = products.findIndex(p => p.id === id);
    
    if (productIndex === -1) {
        return res.status(404).json({
            success: false,
            error: 'Produto não encontrado'
        });
    }
    
    const deletedProduct = products.splice(productIndex, 1)[0];
    
    res.json({
        success: true,
        data: deletedProduct,
        message: 'Produto deletado com sucesso'
    });
});

module.exports = router;