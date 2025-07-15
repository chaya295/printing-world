import express from 'express';
import { getItems,updateItems,getOrders} from '../controllers/shoppingCart.js';

const shoppingCartRouter = express.Router();
shoppingCartRouter.use(express.json())

shoppingCartRouter.post('/', updateItems);
// shoppingCartRouter.post('/getUpdateCart',getItems);
shoppingCartRouter.get('/',getItems);
shoppingCartRouter.get('/allOrders',getOrders);


export default shoppingCartRouter;