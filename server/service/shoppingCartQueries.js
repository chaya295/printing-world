import con from '../../db/createConnection.js';

export async function queryGetItems(id) {

    let query = `SELECT * FROM shoppingcart WHERE user_id = ?`;    
    const [result] = await con.query(query, [id]);
    
    return result;
  }


  export async function queryDeleteItems(id) {

    let query = `DELETE FROM shoppingcart WHERE user_id = ?`;
    const [result] = await con.query(query, [id]);
    return result;
  }

export async function queryPostItems(cart,id) {
console.log(cart);
  let query = `INSERT INTO shoppingcart (user_id, item_id,category, type , size , quantity, price, src, isPaid,isPlaced) VALUES (?,?, ?, ?, ?, ?, ? , ?,true,false)`;
    for (const item of cart) {
        const params = [id, item.item_id,item.category, item.type,item.size, item.quntity,item.price, item.src];
        await con.query(query, params);
    }
    return;
}

export async function queryGetOrders(isPaid,isPlaced){
    let query = `SELECT * FROM shoppingcart WHERE isPaid = ? AND isPlaced = ?`;    
    const [result] = await con.query(query, [isPaid,isPlaced]);
    return result;
}

export async function queryGetDashboardStats() {
    const [revenueByCategory] = await con.query(
        `SELECT category, SUM(price * quantity) as total FROM shoppingcart WHERE isPaid = 1 GROUP BY category ORDER BY total DESC`
    );
    const [ordersByStatus] = await con.query(
        `SELECT 
            SUM(CASE WHEN isPaid=1 AND isPlaced=0 THEN 1 ELSE 0 END) as pending,
            SUM(CASE WHEN isPaid=1 AND isPlaced=1 THEN 1 ELSE 0 END) as completed,
            SUM(CASE WHEN isPaid=0 THEN 1 ELSE 0 END) as unpaid
        FROM shoppingcart`
    );
    const [topProducts] = await con.query(
        `SELECT category, type, SUM(quantity) as totalQty FROM shoppingcart WHERE isPaid=1 GROUP BY category, type ORDER BY totalQty DESC LIMIT 5`
    );
    const [monthlyRevenue] = await con.query(
        `SELECT DATE_FORMAT(NOW(), '%Y-%m') as month, SUM(price * quantity) as total FROM shoppingcart WHERE isPaid=1`
    );
    return { revenueByCategory, ordersByStatus: ordersByStatus[0], topProducts, monthlyRevenue };
}