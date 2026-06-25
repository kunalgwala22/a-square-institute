import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="pt-20 min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-8xl font-bold text-primary opacity-20">404</p>
        <h1 className="text-3xl font-bold text-on-surface mt-4">Page Not Found</h1>
        <p className="text-on-surface-variant mt-2">Looks like this page doesn't exist.</p>
        <Link to="/">
          <button className="mt-6 bg-primary-container text-on-primary-container px-8 py-3 rounded-xl font-bold">
            Go Home
          </button>
        </Link>
      </div>
    </main>
  );
}
