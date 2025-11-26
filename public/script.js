document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('upload-form');
  const loadingDiv = document.getElementById('loading');
  const errorDiv = document.getElementById('error');
  const resultDiv = document.getElementById('result');
  const previewFrame = document.getElementById('preview');
  const codeTabs = document.querySelector('.code-tabs');
  const copyButton = document.getElementById('copy-button');
  const downloadButton = document.getElementById('download-button');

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

  let activeEditor = htmlEditor;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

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

    htmlEditor.setValue(html, -1);
    cssEditor.setValue(css, -1);
    jsEditor.setValue(js, -1);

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

  codeTabs.addEventListener('click', (e) => {
    if (e.target.classList.contains('tab-button')) {
      const tab = e.target.dataset.tab;
      document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');

      document.querySelectorAll('.code-editor').forEach(editor => {
        editor.classList.toggle('active', editor.id === `${tab}-code`);
      });

      if (tab === 'html') activeEditor = htmlEditor;
      else if (tab === 'css') activeEditor = cssEditor;
      else if (tab === 'js') activeEditor = jsEditor;
    }
  });

  copyButton.addEventListener('click', () => {
    const code = activeEditor.getValue();
    navigator.clipboard.writeText(code).then(() => {
      copyButton.textContent = 'Copied!';
      setTimeout(() => (copyButton.textContent = 'Copy Code'), 2000);
    });
  });

  downloadButton.addEventListener('click', () => {
    const html = htmlEditor.getValue();
    const css = cssEditor.getValue();
    const js = jsEditor.getValue();

    const fullHtml = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Generated Page</title>
        <style>${css}</style>
      </head>
      <body>
        ${html}
        <script>${js}<\/script>
      </body>
      </html>
    `;

    const blob = new Blob([fullHtml], { type: 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'generated-page.html';
    a.click();
    URL.revokeObjectURL(a.href);
  });
});
