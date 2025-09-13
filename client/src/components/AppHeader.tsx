import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Building2, BarChart3, Shield, Moon, Sun } from "lucide-react";

interface AppHeaderProps {
  isAdmin?: boolean;
  onToggleAdmin?: (isAdmin: boolean) => void;
}

export default function AppHeader({ isAdmin = false, onToggleAdmin }: AppHeaderProps) {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    // Toggle dark class on document element
    if (!isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    console.log('Theme toggled:', !isDark ? 'dark' : 'light');
  };

  const toggleAdmin = () => {
    const newAdminState = !isAdmin;
    if (onToggleAdmin) {
      onToggleAdmin(newAdminState);
    }
    console.log('Admin mode toggled:', newAdminState);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between px-6">
        {/* Logo and Title */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-foreground">Precision Benchmark</h1>
              <p className="text-xs text-muted-foreground">Financial Performance Analysis</p>
            </div>
          </div>
        </div>

        {/* Navigation and Controls */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Precision Engineering</span>
          </div>
          
          {/* Admin Toggle */}
          <Button
            variant={isAdmin ? "default" : "outline"}
            size="sm"
            data-testid="button-toggle-admin"
            onClick={toggleAdmin}
            className="gap-2"
          >
            <Shield className="h-4 w-4" />
            {isAdmin ? (
              <>
                Admin Mode
                <Badge variant="secondary" className="ml-1">ON</Badge>
              </>
            ) : (
              "Admin"
            )}
          </Button>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            data-testid="button-toggle-theme"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {isDark ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}