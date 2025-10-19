import { type FC } from 'hono/jsx';

export const Output: FC = () => {
  return (
    <div>
      <p id="api-output">Loading...</p>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              fetch('/api')
                .then(res => res.json())
                .then(data => {
                  const output = document.getElementById('api-output');
                  if (output) {
                    output.innerHTML = '<code>' + JSON.stringify(data, null, 2) + '</code>';
                  }
                })
                .catch(err => {
                  const output = document.getElementById('api-output');
                  if (output) {
                    output.innerHTML = '<span style="color: red;">Error loading data: ' + err.message + '</span>';
                  }
                });
            })();
          `,
        }}
      />
    </div>
  );
};
