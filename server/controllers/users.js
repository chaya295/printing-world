import { queryCheckUser, queryAddUser } from '../service/usersOueries.js';

export async function getDetails(req, res) {
    try {
        const details = req.body;
        let user = await queryCheckUser(details.email);
        
        if (user.length == 0) {
            user = await queryAddUser(details.email, details.password);
            res.status(201).json({ message: 'User added successfully', body: { id: user.insertId, role: 'user' } }); // כאן תוכל לשים את ה-role ברירת מחדל
        } else {
            if (details.password != user[0].password) {
                res.status(401).json({ error: 'Wrong email or password' });
            } else {
                res.status(200).json({ message: 'Login successful', body: { id: user[0].id, role: user[0].role } }); // החזרת ה-role
            }
        }
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
}
