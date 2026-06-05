/**
 * seed-admin.js
 * Run once to create the first admin account.
 * Usage: node seed-admin.js
 */
require('dotenv').config();
const bcrypt = require('bcryptjs');
const { Pool } = require('pg');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function seed() {
  const name     = 'Admin';
  const email    = 'admin@gorilla.com';
  const password = 'admin1234';
  const role     = 'admin';

  const hash = await bcrypt.hash(password, 12);

  try {
    await pool.query(
      `INSERT INTO users (name, email, password, role) VALUES ($1,$2,$3,$4)
       ON CONFLICT (email) DO UPDATE SET password = EXCLUDED.password, role = EXCLUDED.role`,
      [name, email, hash, role]
    );
    console.log('✅ Admin user created:');
    console.log(`   Email:    ${email}`);
    console.log(`   Password: ${password}`);
    console.log('   ⚠  Change the password after first login!');
  } catch (err) {
    console.error('Error seeding admin:', err.message);
  } finally {
    await pool.end();
  }
}

seed();
