const boom = require('@hapi/boom');

const { models }= require('../libs/sequelize');

class CatalogService {

  constructor(){
  }
  async create(data) {
    const newCategory = await models.Catalog.create(data);
    return newCategory;
  }

  async find() {
    const categories = await models.Catalog.findAll();
    return categories;
  }

  async findOne(id) {
    const Catalog = await models.Catalog.findByPk(id, {
      include: ['products']
    });
    return Catalog;
  }

  async update(id, changes) {
    return {
      id,
      changes,
    };
  }

  async delete(id) {
    return { id };
  }

}

module.exports = CatalogService;
