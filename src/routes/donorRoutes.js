const r=require('express').Router();const c=require('../controllers/donorController');const {protect,authorize}=require('../middleware/auth');
r.use(protect);r.get('/',c.getDonors);r.post('/',authorize('admin','donor'),c.createDonor);r.delete('/:id',authorize('admin'),c.deleteDonor);module.exports=r;
