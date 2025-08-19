const crypto = require('crypto');

module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('Artistes', [
      {
        id:crypto.randomUUID(),
        name: 'John Doe',
        gender: 'Male',
        genre: 'Pop',
        country: 'Unknown',
        is_married: false,
        record_label: 'DBA Music',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id:crypto.randomUUID(),
        name: 'Jones Mary',
        gender: 'Female',
        genre: 'Pop',
        country: 'Unknown',
        is_married: false,
        record_label: 'Sonic Music',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
       {
        id:crypto.randomUUID(),
        name: 'Rose Gay',
        gender: 'Female',
        genre: 'Pop',
        country: 'Unknown',
        is_married: false,
        record_label: 'S-Music',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },
  down: (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('Artistes', null, {});
  },
};