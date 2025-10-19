import { type FC } from 'hono/jsx';
import { Layout } from './layout';
import { Output } from './output';

export const Page: FC = () => {
  return (
    <Layout>
      <h1>Timestamp Microservice</h1>
      <hr />
      <div class="container">
        <h2>Example Usage:</h2>
        <ul>
          <li>
            <a href="api/2025-12-25" target="_blank">
              https://project-timestamp.rd-studios.workers.dev/api/2025-12-25
            </a>
          </li>
          <li>
            <a href="api/1766620800000" target="_blank">
              https://project-timestamp.rd-studios.workers.dev/api/1451001600000
            </a>
          </li>
        </ul>

        <h2>Example Output:</h2>
        <Output />
      </div>

      <div class="footer">
        <p>By RichieRichCR</p>
      </div>
    </Layout>
  );
};
