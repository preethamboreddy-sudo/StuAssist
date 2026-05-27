import { Link } from 'react-router-dom';
import { Logo } from '@/components/common/Logo';
import { APP_TAGLINE } from '@/utils/constants';

const footerLinks = {
  Product: [
    { label: 'Features', href: '#features' },
    { label: 'Roadmaps', href: '#roadmaps' },
    { label: 'Progress', href: '#progress' },
    { label: 'Careers', href: '#careers' },
  ],
  Account: [
    { label: 'Sign up', to: '/signup' },
    { label: 'Log in', to: '/login' },
  ],
};

export function LandingFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="page-container py-12 sm:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-2">
            <Logo to="/" />
            <p className="mt-3 max-w-sm text-sm text-muted">{APP_TAGLINE}</p>
            <p className="mt-4 text-sm text-muted">
              Structured growth for academics, skills, and career readiness.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Product</h3>
            <ul className="mt-3 space-y-2">
              {footerLinks.Product.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Account</h3>
            <ul className="mt-3 space-y-2">
              {footerLinks.Account.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} StuAssist. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Guidance Beyond Classrooms
          </p>
        </div>
      </div>
    </footer>
  );
}
