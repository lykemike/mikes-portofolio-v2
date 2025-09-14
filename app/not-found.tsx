import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        {/* Header Section */}
        <div className="space-y-4">
          <div className="text-8xl font-bold text-primary">404</div>
          <h1 className="text-4xl font-bold text-foreground text-balance">
            Oops! We couldn&apos;t find that page.
          </h1>
          <p className="text-xl text-muted-foreground text-pretty">
            But don&apos;t worry, let&apos;s get you back on track!
          </p>
        </div>

        {/* Navigation Options */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href="/" className="flex items-center gap-2">
              <Home className="h-4 w-4" />
              Go to Home
            </Link>
          </Button>
        </div>

        {/* Footer Message */}
        <div className="pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground italic">
            &quot;Even the best get lost sometimes!&quot;
          </p>
        </div>
      </div>
    </div>
  );
}
