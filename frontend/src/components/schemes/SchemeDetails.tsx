import type { SchemeDetail, StructuredField } from "../../types/api";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/Tabs";

interface SchemeDetailsProps {
  scheme: SchemeDetail;
}

function renderStructuredSection(
  field: StructuredField,
  emptyFallback: string,
) {
  if (!field) {
    return <p className="text-sm text-text-secondary">{emptyFallback}</p>;
  }

  if (Array.isArray(field)) {
    if (field.length === 0) {
      return <p className="text-sm text-text-secondary">{emptyFallback}</p>;
    }
    return (
      <ul className="list-disc space-y-2 pl-5 text-sm text-text-primary">
        {field.map((entry, idx) => (
          <li key={idx}>{entry}</li>
        ))}
      </ul>
    );
  }

  const entries = Object.entries(field);
  if (entries.length === 0) {
    return <p className="text-sm text-text-secondary">{emptyFallback}</p>;
  }

  return (
    <dl className="space-y-2.5 text-sm">
      {entries.map(([key, value]) => (
        <div key={key} className="rounded-lg border border-border-subtle bg-surface-secondary p-3">
          <dt className="font-semibold text-navy-primary">{key}</dt>
          <dd className="mt-1 text-text-secondary">
            {Array.isArray(value) ? value.join(", ") : String(value)}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function SchemeDetails({ scheme }: SchemeDetailsProps) {
  const verifiedDate = scheme.last_verified_at
    ? new Date(scheme.last_verified_at).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

  return (
    <article className="space-y-6">
      <header className="rounded-2xl border border-border-subtle bg-surface-secondary p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          {scheme.category ? (
            <span className="rounded-full bg-navy-primary px-3 py-1 text-xs font-medium text-surface">
              {scheme.category.name}
            </span>
          ) : null}
          {scheme.state ? (
            <span className="rounded-full border border-border-subtle bg-surface px-3 py-1 text-xs font-medium text-text-secondary">
              {scheme.state}
            </span>
          ) : null}
          {verifiedDate ? (
            <span className="rounded-full bg-indian-green/10 px-3 py-1 text-xs font-medium text-indian-green">
              Verified {verifiedDate}
            </span>
          ) : null}
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-navy-primary sm:text-3xl">
          {scheme.name}
        </h1>

        <p className="mt-3 text-base text-text-secondary">
          {scheme.description?.trim() || "No summary description provided."}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          {scheme.official_url ? (
            <a
              href={scheme.official_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-xl bg-navy-primary px-4 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-navy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-primary"
            >
              Visit Official Government Portal ↗
            </a>
          ) : null}

          {scheme.data_source ? (
            <span className="text-xs text-text-secondary">
              Source:{" "}
              <a
                href={scheme.data_source.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-navy-primary hover:underline"
              >
                {scheme.data_source.source_name}
              </a>
            </span>
          ) : null}
        </div>
      </header>

      <div
        role="note"
        className="rounded-xl border border-saffron/40 bg-surface-secondary px-4 py-3 text-sm font-medium text-navy-primary"
      >
        Please verify eligibility and application requirements through the official
        government portal.
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="eligibility">Eligibility</TabsTrigger>
          <TabsTrigger value="benefits">Benefits</TabsTrigger>
          <TabsTrigger value="application">Application & Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="rounded-xl border border-border-subtle bg-surface p-6">
            <h2 className="text-base font-semibold text-navy-primary">
              Target Beneficiaries
            </h2>
            <div className="mt-3">
              {renderStructuredSection(
                scheme.target_beneficiaries,
                "Target beneficiary details are not specified.",
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="eligibility">
          <div className="rounded-xl border border-border-subtle bg-surface p-6">
            <h2 className="text-base font-semibold text-navy-primary">
              Eligibility Criteria
            </h2>
            <div className="mt-3">
              {renderStructuredSection(
                scheme.eligibility_criteria,
                "Eligibility criteria are not listed. Refer to the official portal.",
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="benefits">
          <div className="rounded-xl border border-border-subtle bg-surface p-6">
            <h2 className="text-base font-semibold text-navy-primary">
              Scheme Benefits
            </h2>
            <div className="mt-3">
              {renderStructuredSection(
                scheme.benefits,
                "Benefit details are not listed. Refer to the official portal.",
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="application">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border-subtle bg-surface p-6">
              <h2 className="text-base font-semibold text-navy-primary">
                Application Process
              </h2>
              <div className="mt-3">
                {renderStructuredSection(
                  scheme.application_process,
                  "Application steps are available on the official portal.",
                )}
              </div>
            </div>

            <div className="rounded-xl border border-border-subtle bg-surface p-6">
              <h2 className="text-base font-semibold text-navy-primary">
                Required Documents
              </h2>
              <div className="mt-3">
                {renderStructuredSection(
                  scheme.required_documents,
                  "Required documents are not listed. Refer to the official portal.",
                )}
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </article>
  );
}
