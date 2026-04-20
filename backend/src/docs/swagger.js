const swaggerJSDoc = require("swagger-jsdoc");

const swaggerDefinition = {
  openapi: "3.0.0",
  info: {
    title: "Parking Management System API",
    version: "1.0.0",
    description: "RESTful API for parking operations, billing, reporting, and administration"
  },
  servers: [
    {
      url: "http://localhost:5000"
    }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT"
      }
    }
  },
  security: [
    {
      bearerAuth: []
    }
  ],
  paths: {
    "/api/auth/register": {
      post: {
        tags: ["Auth"],
        summary: "Register a new user",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "email", "password"],
                properties: {
                  name: { type: "string" },
                  email: { type: "string", format: "email" },
                  password: { type: "string", minLength: 6 }
                }
              }
            }
          }
        },
        responses: {
          201: { description: "User registered successfully" }
        }
      }
    },
    "/api/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Login a user",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "password"],
                properties: {
                  email: { type: "string", format: "email" },
                  password: { type: "string" }
                }
              }
            }
          }
        },
        responses: {
          200: { description: "Login successful" }
        }
      }
    },
    "/api/auth/me": {
      get: {
        tags: ["Auth"],
        summary: "Get the currently authenticated user",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Authenticated user fetched successfully" },
          401: { description: "Invalid or missing token" }
        }
      }
    },
    "/api/parking/entry": {
      post: {
        tags: ["Parking"],
        summary: "Register a car entry",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["license_plate"],
                properties: {
                  license_plate: { type: "string" }
                }
              }
            }
          }
        },
        responses: {
          201: { description: "Parking entry created" }
        }
      }
    },
    "/api/parking/exit/{entryId}": {
      put: {
        tags: ["Parking"],
        summary: "Process car exit and generate bill",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            in: "path",
            name: "entryId",
            required: true,
            schema: { type: "string" }
          }
        ],
        responses: {
          200: { description: "Parking exit processed" }
        }
      }
    },
    "/api/parking/vacant-spaces": {
      get: {
        tags: ["Parking"],
        summary: "Get current vacant space count",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Vacant spaces fetched" }
        }
      }
    },
    "/api/reports/exited": {
      get: {
        tags: ["Reports"],
        summary: "Get exited cars report",
        security: [{ bearerAuth: [] }],
        parameters: [
          { in: "query", name: "from", schema: { type: "string", format: "date-time" } },
          { in: "query", name: "to", schema: { type: "string", format: "date-time" } },
          { in: "query", name: "page", schema: { type: "integer" } },
          { in: "query", name: "limit", schema: { type: "integer" } }
        ],
        responses: {
          200: { description: "Exited report fetched" }
        }
      }
    },
    "/api/reports/entered": {
      get: {
        tags: ["Reports"],
        summary: "Get entered cars report",
        security: [{ bearerAuth: [] }],
        parameters: [
          { in: "query", name: "from", schema: { type: "string", format: "date-time" } },
          { in: "query", name: "to", schema: { type: "string", format: "date-time" } },
          { in: "query", name: "page", schema: { type: "integer" } },
          { in: "query", name: "limit", schema: { type: "integer" } }
        ],
        responses: {
          200: { description: "Entered report fetched" }
        }
      }
    },
    "/api/entries": {
      get: {
        tags: ["Records"],
        summary: "Get paginated parking entries",
        security: [{ bearerAuth: [] }],
        parameters: [
          { in: "query", name: "status", schema: { type: "string" } },
          { in: "query", name: "page", schema: { type: "integer" } },
          { in: "query", name: "limit", schema: { type: "integer" } }
        ],
        responses: {
          200: { description: "Entries fetched" }
        }
      }
    },
    "/api/users": {
      get: {
        tags: ["Users"],
        summary: "Get paginated users list",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Users fetched" }
        }
      }
    }
  }
};

module.exports = swaggerJSDoc({
  definition: swaggerDefinition,
  apis: []
});
