const express = require('express');
const axios = require('axios');
const bodyParser = require('body-parser');
require('dotenv').config();
const cors = require('cors');



const app = express();
const PORT = process.env.PORT;

// Middleware
app.use(bodyParser.json());
app.use(cors()); 

// const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
// console.log("OPENAI_API_KEY", OPENAI_API_KEY);

// Middleware to validate API key
const validateApiKey = (req, res, next) => {
    const apiKey = req.headers.authorization;
  
    // Check if the Authorization header is present and formatted correctly
    if (!apiKey || !apiKey.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Unauthorized: Missing or invalid API key' });
    }
  
    // Extract the API key from the Authorization header
    const extractedApiKey = apiKey.split(' ')[1];  
  
    // Validate the API key (e.g., check against a list of valid keys)
    if (extractedApiKey !== process.env.OPENAI_API_KEY) {
      return res.status(401).json({ message: 'Unauthorized: Invalid API key' });
    }
  
    // API key is valid, proceed to the next middleware
    next();
  };

// Route to handle the request from the frontend
app.post('/openai-request', async (req, res) => {
    try {
        const { requestData } = req.body;

        console.log('====================================');
        console.log("openai-request/req",req.headers);
        console.log('====================================');

        const headers = {
            'Content-Type': 'application/json',
            'Authorization': req.headers.authorization
        };
          
        // Make the API request to OpenAI
        const response = await axios.post(
            'https://api.openai.com/v1/chat/completions',
            requestData,
            { headers }
        );

        res.json(response.data);
        
    } catch (error) {
        console.error('Error:', error.response.data);
        res.status(500).json({ error: 'An error occurred' });
    }
});
app.post('/gemini-openai', async (req, res) => {
    try {
        const { requestData } = req.body;

        console.log('====================================');
        console.log("gemini-openai/req",req.query.key);
        console.log('====================================');

        const headers = {
            'Content-Type': 'application/json',
            // 'Authorization': req.headers.authorization
        };

        const apiKey = req.query.key

        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent/?key=${apiKey}`

        // Make the API request to OpenAI
        const response = await axios.post(
            apiUrl,
            requestData,
            { headers }
        );

        res.json(response.data);

        
    } catch (error) {
        console.error('Error:', error.response);
        res.status(500).json({ error: 'An error occurred' });
    }
});
app.post('/azure-openai', async (req, res) => {

    console.log("azure-openai/req.body:", req.body);
    try {
        const { requestData} = req.body;
        const resourceName = req.body.resourceName;
        const deploymentName = req.body.deploymentName;
        // console.log("req.body:",req.body);

        const headers = {
            'Content-Type': 'application/json',
            'api-key': req.headers['api-key']
        };

        const apiUrl = `https://${resourceName}.openai.azure.com/openai/deployments/${deploymentName}/chat/completions?api-version=2024-02-15-preview`

        // Make the API request to OpenAI
        const response = await axios.post(
            apiUrl,
            requestData,
            { headers }
        );

        res.json(response.data);
        console.log("response.data:", response.data.choices[0].message)
        
    } catch (error) {
        console.error('Error:', error.message);
        res.status(500).json({ error: 'An error occurred' });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});



// // Define your OpenAI API key
// const OPENAI_API_KEY = '';

// // Define the request payload
// const requestData = {
//     model: 'gpt-3.5-turbo',
//     messages: [{ role: 'user', content: 'Say this is a test!' }],
//     temperature: 0.7
// };

// // Define the request headers
// const headers = {
//     'Content-Type': 'application/json',
//     'Authorization': `Bearer ${OPENAI_API_KEY}`
// };

// // Make the API request
// axios.post('https://api.openai.com/v1/chat/completions', requestData, { headers })
//     .then(response => {
//         console.log('Response:', response.data);
//     })
//     .catch(error => {
//         console.error('Error:', error.response.data);
//     });
