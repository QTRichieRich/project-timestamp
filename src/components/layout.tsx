import type { FC } from 'hono/jsx';

export const Layout: FC = (props) => {
  return (
    <html>
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Timestamp Microservice</title>
        <style>{`
          body { font-family: Arial, sans-serif; margin: 40px; }
          .container { margin: 20px 0; }
          code { background: #f5f5f5; padding: 10px; display: block; border-radius: 4px; }
          .footer { margin-top: 40px; color: #666; }
        `}</style>
      </head>
      <body>
        {props.children}
        {/* If you want to use external JS file, uncomment the line below */}
        {/* <script src="/static/client.js"></script> */}
      </body>
    </html>
  );
};
