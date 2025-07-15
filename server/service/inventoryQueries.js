import con from '../../db/createConnection.js';

export async function queryGetItems(category) {

  
  let query = `SELECT * FROM inventory WHERE category = ?`;
  const [result] = await con.query(query, [category]);
  return result;
}

export async function queryAddItem(item){
  let query = `INSERT INTO inventory (category, src, backSrc) VALUES (?, ?,   ?)`;
  try {
    const [result] = await con.query(query,  [item.category, item.src, item.backSrc ]);
    return result; 
  } catch (error) {
    console.error('Error inserting user:', error);
    throw error; 
  }
}
export async function queryDeleteItem(id) {

  let query = `DELETE FROM inventory WHERE id = ?`;
  const [result] = await con.query(query, [id]);
  return result;
}

