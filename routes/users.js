
const express = require('express');
const router = express.Router();

const pool = require('../config/db');

router.get('/', async (req, res) => {
    try{
    const [rows,fields] = await pool.query('SELECT * FROM users');
  res.json(rows);
} catch (error) {
    console.error(error);
    res.status(500).send('Error occurred while fetching users');
}
});
router.post('/', async (req, res) => {
    try {
        const { name, email } = req.body;   
        const [existingUser] = await pool.query('Select * from users where email = ?', [email]);
        if (existingUser.length > 0) {
            return res.status(400).send('User with this email already exists');
        }
        const [result] = await pool.query('INSERT INTO users (name, email) VALUES (?, ?)', [name, email]);
        res.json({ id: result.insertId, name, email });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error occurred while creating user');
    }
});
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email } = req.body;

        const [existingUser] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
        if (existingUser.length === 0) {
            return res.status(404).send('User not found');
        }

        const [result] = await pool.query('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, id]);
        res.json({ id, name, email });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error occurred while updating user');
    }
});
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const [existingUser] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
        if (existingUser.length === 0) {
            return res.status(404).send('User not found');
        }

        const [result] = await pool.query('DELETE FROM users WHERE id = ?', [id]);
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error occurred while deleting user');
    }
});

module.exports = router;