const Joi = require('joi');

const id = Joi.number().integer();
const name = Joi.string().min(3).max(15);
const image = Joi.string().uri();

const createCatalogSchema = Joi.object({
  name: name.required(),
  image: image.required()
});

const updateCatalogSchema = Joi.object({
  name: name,
  image: image
});

const getCatalogSchema = Joi.object({
  id: id.required(),
});

module.exports = { createCatalogSchema, updateCatalogSchema, getCatalogSchema }
