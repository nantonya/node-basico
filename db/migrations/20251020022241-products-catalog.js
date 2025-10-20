'use strict';

const { CatalogSchema, CATALOG_TABLE } = require('./../models/catalog.model');
const { ProductSchema, PRODUCT_TABLE } = require('./../models/product.model');

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.createTable(CATALOG_TABLE, CatalogSchema);
    await queryInterface.createTable(PRODUCT_TABLE, ProductSchema);
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable(CATALOG_TABLE);
    await queryInterface.dropTable(PRODUCT_TABLE);
  }
};
