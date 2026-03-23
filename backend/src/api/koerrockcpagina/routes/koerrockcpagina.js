'use strict';

const { createCoreRoute } = require('@strapi/strapi').factories;

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/koerrockcpagina',
      handler: 'koerrockcpagina.find',
      config: {
        auth: false,
        policies: [],
        middlewares: [],
      },
    },
  ],
};
