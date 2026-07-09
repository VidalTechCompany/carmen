import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-primary">404</p>
      <h1 className="mt-2 text-4xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-3 max-w-md text-slate-600">The page you requested does not exist or may have been moved.</p>
      <Link href="/" className="mt-6">
        <Button>Back to Homepage</Button>
      </Link>
    </div>
  );
}
