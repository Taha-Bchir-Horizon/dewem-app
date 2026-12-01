'use client';

import { useEffect, useState } from 'react';

type SwaggerUiOptions = {
  deepLinking: boolean;
  dom_id: string;
  layout: string;
  plugins: unknown[];
  presets: unknown[];
  url: string;
};

type SwaggerUiBundle = {
  (options: SwaggerUiOptions): unknown;
  plugins: { DownloadUrl: unknown };
  presets: { apis: unknown };
};

declare global {
  interface Window {
    SwaggerUIBundle?: SwaggerUiBundle;
  }
}

export function SwaggerUi() {
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = '/swagger-ui/swagger-ui.css';
    document.head.append(stylesheet);

    const script = document.createElement('script');
    script.src = '/swagger-ui/swagger-ui-bundle.js';
    script.async = true;
    script.onload = () => {
      const swaggerUi = window.SwaggerUIBundle;

      if (!swaggerUi) {
        setLoadError('Swagger UI failed to initialize.');
        return;
      }

      swaggerUi({
        url: '/api/openapi.json',
        dom_id: '#swagger-ui',
        deepLinking: true,
        presets: [swaggerUi.presets.apis],
        plugins: [swaggerUi.plugins.DownloadUrl],
        layout: 'BaseLayout',
      });
    };
    script.onerror = () => {
      setLoadError('Swagger UI assets could not be loaded.');
    };
    document.body.append(script);

    return () => {
      stylesheet.remove();
      script.remove();
    };
  }, []);

  return (
    <>
      <div id="swagger-ui" />
      {loadError && <p role="alert">{loadError}</p>}
    </>
  );
}
