const { Catalog, CatalogSchema } = require('./catalog.model');
const { Product, ProductSchema } = require('./product.model');

function setupModels(sequelize) {
  Catalog.init(CatalogSchema, Catalog.config(sequelize));
  Product.init(ProductSchema, Product.config(sequelize));

  Catalog.associate(sequelize.models);
  Product.associate(sequelize.models);
}

module.exports = setupModels;
