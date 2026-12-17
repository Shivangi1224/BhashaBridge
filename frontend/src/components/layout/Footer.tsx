import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-surface-secondary">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h2 className="text-base font-bold text-navy-primary">BhashaBridge</h2>
            <p className="mt-2 text-sm text-text-secondary">
              Breaking Language Barriers, One Search at a Time.
            </p>
            <p className="mt-1 text-xs font-medium text-indian-green">
              One India. Many Languages. Equal Opportunities.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-navy-primary">Platform</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-text-secondary">
              <li>
                <Link to="/search" className="hover:text-navy-primary hover:underline">
                  Multilingual Search
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-navy-primary hover:underline">
                  Scheme Categories
                </Link>
              </li>
              <li>
                <Link to="/updates" className="hover:text-navy-primary hover:underline">
                  Government Updates
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-navy-primary hover:underline">
                  About BhashaBridge
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-navy-primary">
              Official Government Sources
            </h3>
            <ul className="mt-2 space-y-1.5 text-sm text-text-secondary">
              <li>
                <a
                  href="https://www.myscheme.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-navy-primary hover:underline"
                >
                  myScheme Portal
                </a>
              </li>
              <li>
                <a
                  href="https://www.india.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-navy-primary hover:underline"
                >
                  National Portal of India
                </a>
              </li>
              <li>
                <a
                  href="https://www.data.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-navy-primary hover:underline"
                >
                  Open Government Data (data.gov.in)
                </a>
              </li>
              <li>
                <a
                  href="https://pib.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-navy-primary hover:underline"
                >
                  Press Information Bureau (PIB)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border-subtle pt-6 text-xs text-text-secondary">
          <p>
            <strong>Disclaimer:</strong> BhashaBridge is an independent educational and
            hackathon project, not affiliated with or endorsed by the Government of India.
            Always verify eligibility and application requirements through official
            government portals.
          </p>
        </div>
      </div>
    </footer>
  );
}
