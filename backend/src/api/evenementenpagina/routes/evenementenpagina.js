'use strict';

const { createCoreRoute } = require('@strapi/strapi').factories;

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/evenementenpagina',
      handler: 'evenementenpagina.find',
      config: {
        auth: false,
        policies: [],
        middlewares: [],
      },
    },
  ],
};
