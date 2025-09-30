import { Link, useLocation } from "react-router-dom";

export default function Placeholder() {
  const { pathname } = useLocation();
  const title = pathname
    .split("/")
    .filter(Boolean)
    .map((s) => s[0]?.toUpperCase() + s.slice(1))
    .join(" ") || "Page";

  return (
    <div className="container py-16 text-center">
      <div className="mx-auto max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full border bg-secondary px-3 py-1 text-xs text-muted-foreground">
          <span className="size-1.5 rounded-full bg-primary" />
          Placeholder
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight">{title}</h1>
        <p className="mt-2 text-muted-foreground">
          This page is ready for detailed implementation. Tell me what you want here and I will build it next.
        </p>
        <div className="mt-6">
          <Link to="/" className="text-primary underline">Back to home</Link>
        </div>
      </div>
    </div>
  );
}
