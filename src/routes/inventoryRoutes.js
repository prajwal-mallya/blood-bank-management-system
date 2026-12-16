const r=require('express').Router();const c=require('../controllers/inventoryController');const {protect,authorize}=require('../middleware/auth');
r.use(protect);r.get('/',c.getInventory);r.patch('/:bloodGroup',authorize('admin'),c.adjustInventory);module.exports=r;
