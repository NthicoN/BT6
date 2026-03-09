const mongoose = require('mongoose');
const roleModel = require('../schemas/roles');

async function seedRoles() {
  try {
    await mongoose.connect('mongodb://localhost:27017/NNPTUD-C2');

    const roles = [
      {
        name: 'ADMIN',
        description: 'Full access'
      },
      {
        name: 'MOD',
        description: 'Read all resources, manage product create/update'
      },
      {
        name: 'USER',
        description: 'Basic user role'
      }
    ];

    for (const role of roles) {
      await roleModel.findOneAndUpdate(
        { name: role.name },
        { $set: role, $setOnInsert: { isDeleted: false } },
        { new: true, upsert: true }
      );
    }

    console.log('Seed roles completed: ADMIN, MOD, USER');
    process.exit(0);
  } catch (error) {
    console.error('Seed roles failed:', error.message);
    process.exit(1);
  }
}

seedRoles();
