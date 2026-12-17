import { Link, useParams, useSearchParams } from "react-router-dom";
import { SchemeDetails } from "../components/schemes/SchemeDetails";
import { ErrorState } from "../components/ui/ErrorState";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { useSchemeDetail } from "../hooks/useSchemes";

export function SchemeDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const lang = searchParams.get("lang");
  const numericId = id ? Number(id) : NaN;
  const isValidId = Number.isInteger(numericId) && numericId > 0;

  const { data, isLoading, error, refetch } = useSchemeDetail(
    isValidId ? numericId : null,
    lang,
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <Link
          to="/categories"
          className="text-sm font-medium text-navy-primary hover:underline"
        >
          ← Back to schemes
        </Link>
      </div>

      {!isValidId ? (
        <ErrorState
          title="Invalid scheme identifier"
          message="The requested scheme ID is not valid."
        />
      ) : isLoading ? (
        <div className="flex justify-center py-16">
          <LoadingSpinner label="Loading scheme details..." size="lg" />
        </div>
      ) : error ? (
        <ErrorState
          title="Unable to load scheme details"
          message={error.message}
          onRetry={() => refetch()}
        />
      ) : !data ? (
        <ErrorState
          title="Scheme not found"
          message="The requested government scheme could not be found."
        />
      ) : (
        <SchemeDetails scheme={data} />
      )}
    </div>
  );
}
