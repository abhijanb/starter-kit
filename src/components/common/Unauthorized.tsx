import { Lock } from "lucide-react";
import { Link } from "react-router-dom";

export function Unauthorized() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center">
      <Lock className="w-12 h-12 text-muted-foreground mb-4" />
      <h1 className="text-6xl font-bold mb-4">403</h1>
      <h2 className="text-xl font-semibold mb-2">Unauthorized</h2>
      <p className="text-muted-foreground mb-4">
        You don't have permission to access this page.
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
 * <Route path="/403" element={<Unauthorized />} />
 */
