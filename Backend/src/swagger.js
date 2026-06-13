const express = require("express");
const router = express.Router();
const swaggerJSDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");



const options = {
    // 1. Wrap your API configuration in a "definition" object
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Image Api",
            version: "1.0.0",
            description: "Image Api Documentation",
        },
        tags: [
            {
                name: "Image Api",
                description: "Image Api Documentation"
            },
        ],
        servers: [
            {
                url: `http://localhost:${process.env.PORT || 3000}`,
                description: "Development Server"
            }
        ],
    },
    // 2. Leave the "apis" array outside the definition block
    apis: ["./src/app.js"]
}; // Semicolon is good to go here!


const swaggerDocs = swaggerJSDoc(options);



require("swagger-model-validator")(swaggerDocs);

// FIXED: Removed TypeScript types (: Request, : Response)
router.get("/json", (req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.send(swaggerDocs);
});

router.use("/", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// FIXED: Changed 'export default' to standard NodeJS export
module.exports = router;