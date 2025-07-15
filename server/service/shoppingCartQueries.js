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
            console.log(result);

    return result;
}