document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('upload-form');
  const loadingDiv = document.getElementById('loading');
  const errorDiv = document.getElementById('error');
  const resultDiv = document.getElementById('result');
  const previewFrame = document.getElementById('preview');
  const codeTabs = document.querySelector('.code-tabs');
  const codeEditorsDiv = document.getElementById('code-editors');

  // Initialize Ace editors
  const htmlEditor = ace.edit("html-code");
  htmlEditor.setTheme("ace/theme/monokai");
  htmlEditor.session.setMode("ace/mode/html");

  const cssEditor = ace.edit("css-code");
  cssEditor.setTheme("ace/theme/monokai");
  cssEditor.session.setMode("ace/mode/css");

  const jsEditor = ace.edit("js-code");
  jsEditor.setTheme("ace/theme/monokai");
  jsEditor.session.setMode("ace/mode/javascript");

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Hide previous results and show loading
    resultDiv.classList.add('hidden');
    errorDiv.classList.add('hidden');
    loadingDiv.classList.remove('hidden');

    const formData = new FormData(form);

    try {
      const response = await fetch('/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      displayResult(data);
    } catch (err) {
      displayError(err.message);
    } finally {
      loadingDiv.classList.add('hidden');
    }
  });

  function displayResult({ html, css, js }) {
    resultDiv.classList.remove('hidden');

    // Update Ace editors
    htmlEditor.setValue(html, -1);
    cssEditor.setValue(css, -1);
    jsEditor.setValue(js, -1);

    // Update preview
    const previewContent = `
      <html>
        <head>
          <style>${css}</style>
        </head>
        <body>
          ${html}
          <script>${js}<\/script>
        </body>
      </html>
    `;
    previewFrame.srcdoc = previewContent;
  }

  function displayError(message) {
    errorDiv.textContent = `An error occurred: ${message}`;
    errorDiv.classList.remove('hidden');
  }

  // Tab switching logic
  codeTabs.addEventListener('click', (e) => {
    if (e.target.classList.contains('tab-button')) {
      const tab = e.target.dataset.tab;

      // Update button active state
      document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');

      // Update editor visibility
      document.querySelectorAll('.code-editor').forEach(editor => {
        if (editor.id === `${tab}-code`) {
          editor.classList.add('active');
        } else {
          editor.classList.remove('active');
        }
      });
    }
  });
});
