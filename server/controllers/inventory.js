import con from '../../db/createConnection.js';
import { queryGetItems, queryDeleteItem, queryAddItem } from '../service/inventoryQueries.js';


export async function getItems(req, res) {
    try {

        const queryCategory = req.query.category;
        const items = await queryGetItems(queryCategory);
        res.status(200).json(items)
        return
    }
    catch (err) {
        console.log(err)
        res.status(500).json({ error: err.message });
        return
    }
}


export async function addItems(req, res) {
    try {
        const item = req.body;
        if (!item.category || !item.src || !item.backSrc) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const result = await queryAddItem(item);
        res.status(201).json({ message: 'הפריט נוסף בהצלחה', body: result.insertId });
    } catch (err) {
        console.error('Error adding item:', err);
        res.status(500).json({ error: err.message });
    }
}

export async function deleteItem(req, res) {
    try {

        const id = req.params.id;
        const items = await queryDeleteItem(id);
        res.status(200).json(items)
        return
    }
    catch (err) {
        console.log(err)
        res.status(500).json({ error: err.message });
        return
    }
}
