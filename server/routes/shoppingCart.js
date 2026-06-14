import express from 'express';
import { getItems, updateItems, getOrders, getDashboardStats } from '../controllers/shoppingCart.js';

const shoppingCartRouter = express.Router();
shoppingCartRouter.use(express.json())

shoppingCartRouter.post('/', updateItems);
shoppingCartRouter.get('/', getItems);
shoppingCartRouter.get('/allOrders', getOrders);
shoppingCartRouter.get('/dashboardStats', getDashboardStats);

export default shoppingCartRouter;