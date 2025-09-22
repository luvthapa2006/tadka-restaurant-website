export default function PlaceholderPage({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="container py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="font-display text-4xl font-bold">{title}</h1>
        {description && (
          <p className="mt-3 text-muted-foreground">{description}</p>
        )}
        <p className="mt-6 text-sm text-muted-foreground">
          This page is a placeholder. Ask to fill it with full content when you're ready, and we'll generate a pixel-perfect design.
        </p>
      </div>
    </div>
  );
}
