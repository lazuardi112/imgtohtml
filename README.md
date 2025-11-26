# AI Image to HTML Generator (Open-Source Edition)

This is a full-stack web application that uses a locally-run, open-source AI model to convert an uploaded image and a text prompt into HTML, CSS, and JavaScript code.

## Features

-   **Image and Prompt-based Code Generation:** Upload an image and provide a text prompt to generate a complete webpage.
-   **Locally-Hosted AI:** Runs on the open-source **LLaVA** model via **Ollama**, ensuring you are not dependent on third-party services.
-   **Two-Panel UI:** A clean, modern interface with the input form on the left and the output on the right.
-   **Live Preview:** See a real-time preview of the generated webpage.
-   **Tabbed Code Editor:** View the generated HTML, CSS, and JavaScript in a convenient tabbed editor.
-   **Copy and Download:** Easily copy the code to your clipboard or download the entire page as a single HTML file.

## Tech Stack

-   **Backend:** Node.js, Express.js
-   **File Uploads:** Multer
-   **AI Integration:** Ollama (running the LLaVA model)
-   **Frontend:** HTML, CSS, JavaScript (with Ace Editor)

## Setup and Installation

1.  **Install and run Ollama:**
    Follow the official instructions to download and install Ollama for your operating system from [ollama.com](https://ollama.com/).

2.  **Download the LLaVA model:**
    Once Ollama is running, open your terminal and pull the LLaVA model. This will download the model to your local machine.
    ```bash
    ollama pull llava
    ```

3.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/ai-image-to-html.git
    cd ai-image-to-html
    ```

4.  **Install dependencies:**
    ```bash
    npm install
    ```

## How to Run

1.  **Ensure Ollama is running:**
    Make sure the Ollama application is running in the background. It will serve the LLaVA model locally.

2.  **Start the server:**
    ```bash
    npm start
    ```

3.  **Open your browser:**
    Navigate to `http://localhost:3000`.

## How to Use

1.  Click the "Choose File" button to upload an image of the UI you want to create.
2.  In the "Prompt" text area, describe what you want the AI to do. For example, "Create a responsive login form with a blue color scheme."
3.  Click the "Generate Code" button.
4.  The generated preview and code will appear on the right side of the screen.
5.  Use the "Copy Code" button to copy the code from the active tab or the "Download Code" button to save the entire page as an HTML file.
