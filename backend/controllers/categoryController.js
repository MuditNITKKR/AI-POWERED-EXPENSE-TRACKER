import pool from '../db.js';

export const getCategories = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM categories WHERE user_id = $1 ORDER BY type, name', [req.userId]);
        res.json(result.rows);
    } catch (error) {
        console.error('Error fetching categories:', error);
        res.status(500).json({ message: 'Server error fetching categories' });
    }
};

export const createCategory = async (req, res) => {
    const { name, type, icon, color } = req.body;

    if (!name || !type) {
        return res.status(400).json({ message: 'Please provide name and type for the category' });
    }

    if (type !== 'income' && type !== 'expense') {
        return res.status(400).json({ message: 'Type must be either "income" or "expense"' });
    }

    try {
        const result = await pool.query(
            'INSERT INTO categories (user_id, name, type, icon, color, is_default) VALUES ($1, $2, $3, $4, $5, false) RETURNING *',
            [req.userId, name, type, icon || null, color || null]
        );
        res.status(201).json(result.rows[0]);

    } catch (error) {
        if (error.code === '23505') { // Unique violation
            return res.status(400).json({ message: 'Category name must be unique for the user' });;
        }
        console.error('Error creating category:', error);
        res.status(500).json({ message: 'Server error creating category' });
    }
};

export const updateCategory = async (req, res) => {
    const { id } = req.params;
    const { name, type, icon, color } = req.body;

    try {
        const existingCategoryResult = await pool.query('SELECT * FROM categories WHERE id = $1 AND user_id = $2', [id, req.userId]);

        if (existingCategoryResult.rows.length === 0) {
            return res.status(404).json({ message: 'Category not found' });
        }

        const existingCategory = existingCategoryResult.rows[0];

        const newName = name !== undefined ? name : existingCategory.name;
        const newType = type !== undefined ? type : existingCategory.type;
        const newIcon = icon !== undefined ? icon : existingCategory.icon;
        const newColor = color !== undefined ? color : existingCategory.color;

        if (newType && newType !== 'income' && newType !== 'expense') {
            return res.status(400).json({ message: 'Type must be either "income" or "expense"' });
        }

        const result = await pool.query(
            'UPDATE categories SET name = $1, type = $2, icon = $3, color = $4 WHERE id = $5 AND user_id = $6 RETURNING *',
            [newName, newType, newIcon, newColor, id, req.userId]
        );
        
        res.json(result.rows[0]);
    } catch (error) {
        if (error.code === '23505') { // Unique violation
            return res.status(400).json({ message: 'Category name must be unique for the user' });;
        }
        console.error('Error updating category:', error);
        res.status(500).json({ message: 'Server error updating category' });
    }
};

export const deleteCategory = async (req, res) => {
    const { id } = req.params;

    try {
        const result = await pool.query('DELETE FROM categories WHERE id = $1 AND user_id = $2 RETURNING id', [id, req.userId]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Category not found' });
        }
        res.json({ message: 'Category deleted successfully' });
    } catch (error) {
        console.error('Error deleting category:', error);
        res.status(500).json({ message: 'Server error deleting category' });
    }
};