const { Sequelize, DataTypes, Model } = require('sequelize');
const sequelize = require('../database/database');

class Artiste extends Model {}

Artiste.init(
  {
    // Model attributes are defined here
    id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false
      },
      gender: {
        type: DataTypes.ENUM(['Male', 'Female']),
        allowNull: false
      },
      record_label: {
        type: DataTypes.STRING,
        allowNull: false
      },
      country: {
        type: DataTypes.STRING,
        allowNull: false
      },
      is_married: {
        type: DataTypes.BOOLEAN,
        allowNull: false
      },
      genre:{
        type: DataTypes.ENUM(['Pop', 'Rock', 'Hip-Hop', 'Jazz', 'Classical']),
        allowNull: false
      },
  },
  {
    // Other model options go here
    sequelize, // We need to pass the connection instance
    modelName: 'Artistes', // We need to choose the model name
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  },
);

// the defined model is the class itself
console.log(Artiste === sequelize.models.User); // true

module.exports = Artiste;