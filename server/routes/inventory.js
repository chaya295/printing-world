import express from 'express';
import { getItems,deleteItem,addItems} from '../controllers/inventory.js';

const inventoryRouter = express.Router();
inventoryRouter.use(express.json())

inventoryRouter.get('/', getItems);
inventoryRouter.post('/', addItems);
inventoryRouter.delete('/:id', deleteItem);


export default inventoryRouter;