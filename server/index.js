const express = require('express');
const multer = require('multer');
const path = require('path');
const { Ollama } = require('ollama');
const fs = require('fs');

const app = express();
const port = 3000;

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, '../public')));

// Set up multer for file uploads
const upload = multer({ dest: 'uploads/' });

// Ollama configuration
const ollama = new Ollama({ host: 'http://localhost:11434' });

app.post('/upload', upload.single('image'), async (req, res) => {
  const { prompt } = req.body;
  const imagePath = req.file.path;

  try {
    // Read the image file as a buffer and then convert to base64
    const imageBuffer = fs.readFileSync(imagePath);
    const imageAsBase64 = imageBuffer.toString('base64');

    const response = await ollama.generate({
      model: 'llava',
      prompt: `Generate HTML, CSS, and JavaScript code based on the provided image and the following prompt: ${prompt}. The output should be a single JSON object containing three keys: "html", "css", and "js".`,
      images: [imageAsBase64],
      stream: false, // Ensure we get the full response at once
      format: 'json', // Request JSON output from the model
    });

    // The response from ollama.generate when format is 'json' is already a parsed object
    res.json(response.response);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to generate code from image.' });
  } finally {
    // Clean up the uploaded file
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
