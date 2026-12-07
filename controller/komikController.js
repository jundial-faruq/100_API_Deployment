
const db = require('../models');

const Komik = db.Komik;

// GET semua komik
async function getAllKomik(req, res) {
    try {
        const komik = await Komik.findAll();

        return res.status(200).json(komik);
    } catch (err) {
        console.error('Error fetching komik:', err.message);

        return res.status(500).json({
            error: 'Failed to fetch komik'
        });
    }
}

// GET komik berdasarkan ID
async function getKomikById(req, res) {
    const { id } = req.params;

    try {
        const komik = await Komik.findByPk(id);

        if (!komik) {
            return res.status(404).json({
                error: 'Komik not found'
            });
        }

        return res.status(200).json(komik);
    } catch (err) {
        console.error('Error fetching komik by ID:', err.message);

        return res.status(500).json({
            error: 'Failed to fetch komik by ID'
        });
    }
}

// CREATE komik
async function createKomik(req, res) {
    const { title, description, author } = req.body;

    try {
        const newKomik = await Komik.create({
            title,
            description,
            author
        });

        return res.status(201).json(newKomik);
    } catch (err) {
        console.error('Error creating komik:', err.message);

        return res.status(500).json({
            error: 'Failed to create komik'
        });
    }
}

// UPDATE komik
async function updateKomik(req, res) {
    const { id } = req.params;
    const { title, description, author } = req.body;

    try {
        const komik = await Komik.findByPk(id);

        if (!komik) {
            return res.status(404).json({
                error: 'Komik not found'
            });
        }

        komik.title = title;
        komik.description = description;
        komik.author = author;

        await komik.save();

        return res.status(200).json(komik);
    } catch (err) {
        console.error('Error updating komik:', err.message);

        return res.status(500).json({
            error: 'Failed to update komik'
        });
    }
}

// DELETE komik
async function deleteKomik(req, res) {
    const { id } = req.params;

    try {
        const komik = await Komik.findByPk(id);

        if (!komik) {
            return res.status(404).json({
                error: 'Komik not found'
            });
        }

        await komik.destroy();

        return res.status(200).json({
            message: 'Komik deleted successfully'
        });
    } catch (err) {
        console.error('Error deleting komik:', err.message);

        return res.status(500).json({
            error: 'Failed to delete komik'
        });
    }
}

module.exports = {
    getAllKomik,
    getKomikById,
    createKomik,
    updateKomik,
    deleteKomik
};
