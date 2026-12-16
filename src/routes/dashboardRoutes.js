const r=require('express').Router();const c=require('../controllers/dashboardController');const {protect}=require('../middleware/auth');
r.get('/',protect,c.getDashboard);module.exports=r;
