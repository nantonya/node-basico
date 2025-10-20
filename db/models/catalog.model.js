const { Model, DataTypes, Sequelize } = require('sequelize');

const CATALOG_TABLE = 'catalog';

const CatalogSchema = {
  id: {
    allowNull: false,
    autoIncrement: true,
    primaryKey: true,
    type: DataTypes.INTEGER
  },
  name: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  image: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  createdAt: {
    allowNull: false,
    type: DataTypes.DATE,
    field: 'created_at',
    defaultValue: Sequelize.NOW,
  },
}


class Catalog extends Model {

  static associate(models) {
    this.hasMany(models.Product, {
      as: 'products',
      foreignKey: 'catalogId'
    });
  }

  static config(sequelize) {
    return {
      sequelize,
      tableName: CATALOG_TABLE,
      modelName: 'Catalog',
      timestamps: false
    }
  }
}

module.exports = { Catalog, CatalogSchema, CATALOG_TABLE };
