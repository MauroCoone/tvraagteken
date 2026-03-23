'use strict';

const { createCoreRoute } = require('@strapi/strapi').factories;

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/homepage',
      handler: 'homepage.find',
      config: {
        auth: false,
        policies: [],
        middlewares: [],
      },
    },
  ],
};
