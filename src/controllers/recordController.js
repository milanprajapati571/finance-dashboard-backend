import Record from '../models/Record.js';

export const createRecord = async (req, res) => {
    try {
        const record = new Record({ ...req.body, createdBy: req.user.id });
        await record.save();
        res.status(201).json(record);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

export const getRecords = async (req, res) => {
    try {
        const filters = req.query; 
        const records = await Record.find(filters).sort({ date: -1 });
        res.json(records);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const deleteRecord = async (req, res) => {
    try {
        const record = await Record.findByIdAndDelete(req.params.id);
        if (!record) return res.status(404).json({ error: 'Record not found' });
        res.json({ message: 'Record deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};