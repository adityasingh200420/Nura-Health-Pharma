import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="grid min-h-[60vh] place-items-center py-24 text-center">
      <div>
        <p className="font-display text-7xl font-extrabold text-brand-red">404</p>
        <h1 className="mt-4 text-3xl font-bold text-brand-navy">Page not found</h1>
        <p className="mt-3 text-muted">The page you are looking for does not exist or has moved.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/">Go to home</Button>
          <Button href="/products" variant="outline">
            View products <ArrowRight aria-hidden className="size-4" />
          </Button>
        </div>
      </div>
    </Container>
  );
}
