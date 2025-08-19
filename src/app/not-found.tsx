import Link from "next/link";
import Button from "@/components/ui/Button";
import { Home, Search, ChefHat } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-gray-50">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="text-8xl mb-6">🍜❓</div>
        
        <h1 className="text-6xl font-heading font-bold text-primary mb-4">
          404
        </h1>
        
        <h2 className="text-2xl font-bold mb-4">
          Bowl Not Found
        </h2>
        
        <p className="text-gray-600 mb-8">
          Looks like this ramen bowl doesn't exist yet. 
          Maybe you should create it?
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button variant="primary" size="lg">
              <Home className="w-4 h-4 mr-2" />
              Go Home
            </Button>
          </Link>
          
          <Link href="/gallery">
            <Button variant="secondary" size="lg">
              <Search className="w-4 h-4 mr-2" />
              Browse Gallery
            </Button>
          </Link>
          
          <Link href="/builder">
            <Button variant="ghost" size="lg">
              <ChefHat className="w-4 h-4 mr-2" />
              Create Bowl
            </Button>
          </Link>
        </div>

        <div className="mt-12 p-6 bg-gray-50 rounded-xl">
          <h3 className="font-bold mb-2">Lost? Try these popular pages:</h3>
          <div className="space-y-2 text-sm">
            <Link href="/builder" className="block text-primary hover:underline">
              → Ramen Builder
            </Link>
            <Link href="/gallery" className="block text-primary hover:underline">
              → Community Gallery
            </Link>
            <Link href="/education" className="block text-primary hover:underline">
              → Learn About Ramen
            </Link>
            <Link href="/leaderboard" className="block text-primary hover:underline">
              → Leaderboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}