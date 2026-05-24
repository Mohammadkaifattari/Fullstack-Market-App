import { Button } from "@/components/ui/button";
import { Home, AlertTriangle } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="h-screen flex flex-col items-center justify-center text-center space-y-6 px-4">
      
      <div className="text-yellow-500">
        <AlertTriangle className="w-16 h-16" />
      </div>

      <h1 className="text-5xl font-bold">😅  404</h1>

      <h2 className="text-2xl font-semibold">
        Oops! Page Not Found
      </h2>

      <p className="text-muted-foreground max-w-md">
        Yahan abhi kaam nahi ho raha 😅  
        Admin ne is page ko abhi complete nahi kiya ya ye exist hi nahi karta.
      </p>

      <div className="bg-muted px-4 py-2 rounded-xl text-sm">
        💡 Tip: URL check karo ya home page pe wapas jao
      </div>

      <Link href="/dashboard">
        <Button className="gap-2">
          <Home className="w-4 h-4" />
          Go Back to Dashboard
        </Button>
      </Link>
    </div>
  );
}