
const swaggerJsdocs = require('swagger-docs')
const swaggerUi = require('swagger-ui-express')

const options = {
    definition:{
        openai: "3.0.0",
        info:{
            title:"GeM copilot AI",
            version:"1.0.0",
            decription:"AI Powered Procurement Officer"
        },
        server:[
            {
                url:"http://localhost:5000/api/v1"
            }
        ]
    },
    apis:['./src/routes/*.js']
}