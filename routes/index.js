const express = require('express');

const productsRouter = require('./products.router');
const catalogRouter = require('./catalog.router');

function routerApi(app) {
  const router = express.Router();
  app.use('/api/v1', router);
  router.use('/products', productsRouter);
  router.use('/catalog', catalogRouter);

}

module.exports = routerApi;
