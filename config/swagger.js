const swaggerJsDoc = require("swagger-jsdoc");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Student Management API",
            version: "1.0.0",
            description: "API documentation for Student Management System"
        },
        servers: [
            {
                url: "http://localhost:3000"
            }
        ]
    },
    apis: ["./routes/*.js"]
};

const specs = swaggerJsDoc(options);

module.exports = specs;