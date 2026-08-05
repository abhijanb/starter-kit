import { FileQuestion } from "lucide-react";
import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center">
      <FileQuestion className="w-12 h-12 text-muted-foreground mb-4" />
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <h2 className="text-xl font-semibold mb-2">Page not found</h2>
      <p className="text-muted-foreground mb-4">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90"
      >
        Go home
      </Link>
    </div>
  );
}

/**
 * Usage:
 *
 * <Route path="*" element={<NotFound />} />
 */
