const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Store Rating API',
      version: '1.0.0',
      description: 'API for managing store ratings with user roles and authentication',
    },
    servers: [
      {
        url: 'http://localhost:3000/api',
        description: 'Development server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
              description: 'User ID',
            },
            name: {
              type: 'string',
              minLength: 2,
              maxLength: 60,
              description: 'User name',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'User email',
            },
            address: {
              type: 'string',
              maxLength: 400,
              description: 'User address',
            },
            role: {
              type: 'string',
              enum: ['admin', 'user', 'store_owner'],
              description: 'User role',
            },
          },
        },
        Store: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
              description: 'Store ID',
            },
            name: {
              type: 'string',
              minLength: 2,
              maxLength: 60,
              description: 'Store name',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Store email',
            },
            address: {
              type: 'string',
              maxLength: 400,
              description: 'Store address',
            },
            owner_id: {
              type: 'integer',
              description: 'Store owner ID',
            },
          },
        },
        Rating: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
              description: 'Rating ID',
            },
            user_id: {
              type: 'integer',
              description: 'User ID',
            },
            store_id: {
              type: 'integer',
              description: 'Store ID',
            },
            rating_value: {
              type: 'integer',
              minimum: 1,
              maximum: 5,
              description: 'Rating value (1-5)',
            },
          },
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./src/routes/*.js', './src/controllers/*.js'],
};

const specs = swaggerJsdoc(options);
module.exports = specs;