'use strict';

const { createCoreRoute } = require('@strapi/strapi').factories;

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/contactpagina',
      handler: 'contactpagina.find',
      config: {
        auth: false,
        policies: [],
        middlewares: [],
      },
    },
  ],
};
