const { Sequelize} = require('sequelize')



const sequelize = new Sequelize('musics', 'root', 'root', {
  host: 'localhost',
  dialect: 'mysql'
});

module.exports = sequelize;