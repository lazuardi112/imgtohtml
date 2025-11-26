# AI Image to HTML Generator

This is a full-stack web application that uses AI to convert an uploaded image and a text prompt into HTML, CSS, and JavaScript code.

## Features

-   **Image and Prompt-based Code Generation:** Upload an image and provide a text prompt to generate a complete webpage.
-   **Two-Panel UI:** A clean, modern interface with the input form on the left and the output on the right.
-   **Live Preview:** See a real-time preview of the generated webpage.
-   **Tabbed Code Editor:** View the generated HTML, CSS, and JavaScript in a convenient tabbed editor.
-   **Copy and Download:** Easily copy the code to your clipboard or download the entire page as a single HTML file.

## Tech Stack

-   **Backend:** Node.js, Express.js
-   **File Uploads:** Multer
-   **AI Integration:** OpenAI API (GPT-4o)
-   **Frontend:** HTML, CSS, JavaScript (with Ace Editor)

## Setup and Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/ai-image-to-html.git
    cd ai-image-to-html
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root directory and add your OpenAI API key:
    ```
    OPENAI_API_KEY=your_openai_api_key_here
    ```
    *You can get your API key from the [OpenAI Platform](https://platform.openai.com/account/api-keys).*

## How to Run

1.  **Start the server:**
    ```bash
    npm start
    ```

2.  **Open your browser:**
    Navigate to `http://localhost:3000`.

## How to Use

1.  Click the "Choose File" button to upload an image of the UI you want to create.
2.  In the "Prompt" text area, describe what you want the AI to do. For example, "Create a responsive login form with a blue color scheme."
3.  Click the "Generate Code" button.
4.  The generated preview and code will appear on the right side of the screen.
5.  Use the "Copy Code" button to copy the code from the active tab or the "Download Code" button to save the entire page as an HTML file.
