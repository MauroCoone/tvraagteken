'use strict';

const { createCoreRoute } = require('@strapi/strapi').factories;

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/gallerij',
      handler: 'gallerij.find',
      config: {
        auth: false,
        policies: [],
        middlewares: [],
      },
    },
  ],
};
