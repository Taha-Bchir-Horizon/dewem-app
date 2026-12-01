import type { Metadata } from 'next';
import { SwaggerUi } from '@/components/openapi/swagger-ui';

export const metadata: Metadata = {
  title: 'API Documentation | Formora',
  description: 'Interactive OpenAPI documentation for the Formora API.',
};

export default function ApiDocsPage() {
  return (
    <main className="min-h-screen">
      <header className="border-formora-border border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <a
            className="focus-visible:outline-formora-teal flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4"
            href="/"
          >
            <span className="bg-formora-ink grid size-9 place-items-center rounded-lg text-sm font-bold text-white">
              F
            </span>
            <span className="text-formora-ink font-semibold tracking-tight">
              Formora
            </span>
          </a>
          <a
            className="text-formora-muted hover:text-formora-teal focus-visible:outline-formora-teal text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-4"
            href="/"
          >
            Back to home
          </a>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-2 py-6 sm:px-8 sm:py-10">
        <div className="mb-5 px-3 sm:px-0">
          <p className="text-formora-teal text-sm font-medium">
            Developer tools
          </p>
          <h1 className="text-formora-ink mt-1 text-2xl font-semibold tracking-tight">
            API documentation
          </h1>
          <p className="text-formora-muted mt-2 text-sm leading-6">
            Explore the documented HTTP endpoints and response contracts.
          </p>
        </div>
        <div className="api-documentation border-formora-border overflow-hidden rounded-2xl border bg-white p-2 shadow-sm sm:p-5">
          <SwaggerUi />
        </div>
      </section>
    </main>
  );
}
