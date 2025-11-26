const express = require('express');
const multer = require('multer');
const path = require('path');
const { OpenAI } = require('openai');
const fs = require('fs');

const app = express();
const port = 3000;

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, '../public')));

// Set up multer for file uploads
const upload = multer({ dest: 'uploads/' });

// OpenAI API configuration
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // Make sure to set this environment variable
});

app.post('/upload', upload.single('image'), async (req, res) => {
  const { prompt } = req.body;
  const imagePath = req.file.path;

  try {
    // Read the image file
    const imageAsBase64 = fs.readFileSync(imagePath, 'base64');

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: `Generate HTML, CSS, and JavaScript code based on the provided image and the following prompt: ${prompt}. The output should be a single JSON object containing three keys: "html", "css", and "js".` },
            {
              type: 'image_url',
              image_url: {
                "url": `data:image/jpeg;base64,${imageAsBase64}`
              }
            },
          ],
        },
      ],
    });

    // Clean up the uploaded file
    fs.unlinkSync(imagePath);

    // Assuming the response from OpenAI is a JSON string with the code
    const generatedCode = JSON.parse(response.choices[0].message.content);
    res.json(generatedCode);
  } catch (error) {
    console.error(error);
    fs.unlinkSync(imagePath); // Clean up even if there's an error
    res.status(500).json({ error: 'Failed to generate code from image.' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
