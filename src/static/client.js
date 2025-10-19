// Client-side JavaScript for API interaction
document.addEventListener('DOMContentLoaded', function () {
  const outputElement = document.getElementById('api-output');

  if (outputElement) {
    fetch('/api')
      .then((res) => res.json())
      .then((data) => {
        outputElement.innerHTML = `<code>${JSON.stringify(
          data,
          null,
          2
        )}</code>`;
      })
      .catch((err) => {
        outputElement.innerHTML = `<span style="color: red;">Error loading data: ${err.message}</span>`;
      });
  }
});
