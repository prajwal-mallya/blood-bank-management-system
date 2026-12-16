// Creates demo users (admin / donor / hospital) + sample donors, requests, appointments.
// Run AFTER database/schema.sql:  npm run seed
require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('../src/config/db');
(async () => {
  const users = [
    ['Prajwal Mallya', 'admin@bloodlink.in', 'Admin@123', 'admin'],
    ['Ananya Rao', 'donor@bloodlink.in', 'Donor@123', 'donor'],
    ['City Hospital Staff', 'hospital@bloodlink.in', 'Hospital@123', 'hospital'],
  ];
  for (const [name, email, pass, role] of users) {
    await db.query('INSERT INTO users (name,email,password_hash,role) VALUES (?,?,?,?) ON DUPLICATE KEY UPDATE name=VALUES(name)',
      [name, email, await bcrypt.hash(pass, 10), role]);
  }
  const donors = [
    ['Ananya Rao','O+',24,'Female','9876543210','Mysuru','2026-09-12'],
    ['Rahul Shetty','B+',27,'Male','9876543211','Mysuru','2026-08-20'],
    ['Priya Nair','A+',22,'Female','9876543212','Bengaluru','2026-10-05'],
    ['Arjun Kumar','AB+',29,'Male','9876543213','Mysuru','2026-06-15'],
    ['Sneha Patil','O-',25,'Female','9876543214','Hubballi','2026-11-01'],
    ['Vikram Reddy','A-',31,'Male','9876543215','Mysuru','2026-07-28'],
  ];
  for (const d of donors) await db.query('INSERT INTO donors (name,blood_group,age,gender,phone,city,last_donation_date) VALUES (?,?,?,?,?,?,?)', d);
  await db.query(`INSERT INTO blood_requests (patient_name,blood_group,units,hospital_name,urgency) VALUES
    ('Ramesh Gowda','O+',2,'City Hospital, Mysuru','Urgent'),
    ('Kavya Menon','B-',1,'Apollo Hospital','Critical')`);
  await db.query(`INSERT INTO appointments (donor_id, appointment_date, appointment_time, centre)
    SELECT id, '2026-12-18', '10:00', 'BloodLink Centre, Mysuru' FROM donors WHERE name = 'Ananya Rao' LIMIT 1`);
  await db.query(`INSERT INTO appointments (donor_id, appointment_date, appointment_time, centre)
    SELECT id, '2026-12-19', '11:30', 'NIE Campus Donation Camp' FROM donors WHERE name = 'Rahul Shetty' LIMIT 1`);
  console.log('✅ Seed complete. Demo logins: admin@bloodlink.in / Admin@123, donor@bloodlink.in / Donor@123, hospital@bloodlink.in / Hospital@123');
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
