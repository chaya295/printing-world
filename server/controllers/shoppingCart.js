import { queryGetItems, queryDeleteItems, queryPostItems, queryGetOrders } from '../service/shoppingCartQueries.js';


export async function getItems(req, res) {
    try {

        const user_id = req.query.user_id;
        const items = await queryGetItems(user_id);
        res.status(200).json(items)
        return
    }
    catch (err) {
        console.log(err)
        res.status(500).json({ error: err.message });
        return
    }
}


export async function updateItems(req, res) {
    try {

        const user_id = req.body.id;
        await queryDeleteItems(user_id);
        const cart = req.body.cartItems;
        await queryPostItems(cart, user_id);
        res.status(200).json({ message: 'Shopping cart updated successfully' });
        return
    }
    catch (err) {
        console.log(err)
        res.status(500).json({ error: err.message });
        return
    }
}

export async function getOrders(req, res) {
    try {
        console.log(req.query);

        const isPaid = req.query.isPaid;
        const isPlaced = req.query.isPlaced;

        const items = await queryGetOrders(isPaid,isPlaced);
        console.log(items);

        res.status(200).json(items)
        return
    }
    catch (err) {
        console.log(err)
        res.status(500).json({ error: err.message });
        return
    }
}