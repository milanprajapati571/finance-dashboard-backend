import Record from '../models/Record.js';

export const getSummary = async (req, res) => {
    try {
        const summary = await Record.aggregate([
            {
                $group: {
                    _id: "$type",
                    totalAmount: { $sum: "$amount" }
                }
            }
        ]);

        let totalIncome = 0;
        let totalExpense = 0;

        summary.forEach(item => {
            if (item._id === 'income') totalIncome = item.totalAmount;
            if (item._id === 'expense') totalExpense = item.totalAmount;
        });

        res.json({
            totalIncome,
            totalExpenses: totalExpense,
            netBalance: totalIncome - totalExpense
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};