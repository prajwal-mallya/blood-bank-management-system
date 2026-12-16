const r=require('express').Router();const c=require('../controllers/appointmentController');const {protect,authorize}=require('../middleware/auth');
r.use(protect);r.get('/',c.getAppointments);r.post('/',c.createAppointment);r.patch('/:id/complete',authorize('admin','hospital'),c.completeAppointment);r.patch('/:id/cancel',c.cancelAppointment);module.exports=r;
