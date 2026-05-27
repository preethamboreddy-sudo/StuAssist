import { Outlet, Link } from 'react-router-dom';
import { Logo } from '@/components/common/Logo';
import { APP_TAGLINE } from '@/utils/constants';

export function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background lg:flex-row">
      <div className="hidden flex-1 flex-col justify-between bg-primary-dark p-10 text-white lg:flex">
        <Logo showText className="text-white [&_span]:text-white" to="/" />
        <div className="max-w-md">
          <h2 className="text-3xl font-semibold leading-tight">
            Structured growth for every student
          </h2>
          <p className="mt-4 text-primary-light/90">{APP_TAGLINE}</p>
          <ul className="mt-8 space-y-3 text-sm text-primary-light/80">
            <li>Follow clear learning roadmaps</li>
            <li>Track skills and career readiness</li>
            <li>Build consistency with daily goals</li>
          </ul>
        </div>
        <p className="text-xs text-primary-light/60">
          © {new Date().getFullYear()} StuAssist
        </p>
      </div>

      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between p-4 lg:hidden">
          <Logo to="/" />
        </header>

        <div className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </div>

        <footer className="p-4 text-center text-sm text-muted lg:hidden">
          <Link to="/" className="hover:text-primary">
            Back to home
          </Link>
        </footer>
      </div>
    </div>
  );
}
