import { useState, useEffect } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "./AppSidebar";
import { ChevronLeft, Bell, Search, Menu, X, Home, User, Settings, LogOut, Clipboard, CreditCard, DoorOpen, HelpCircle, IndianRupee } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useAuth } from "@/contexts/AuthContext";
import { useSecurity } from "@/contexts/SecurityContext";
import { useI18n } from "@/contexts/I18nContext";
import { Input } from "./ui/input";
import { Outlet, useLocation, Link, useNavigate } from "react-router-dom";
import { useIsMobile, useDeviceSize } from "@/hooks/use-mobile";
import { EnhancedVersionDisplay } from "@/components/versioning/EnhancedVersionDisplay";
import { PerformanceIndicator } from "@/components/analytics/PerformanceIndicator";
import { trackEvent, startRouteChangeTimer, endRouteChangeTimer } from "@/lib/monitoring";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { 
  Drawer, 
  DrawerTrigger, 
  DrawerContent, 
  DrawerClose, 
  DrawerHeader,
  DrawerTitle,
  DrawerFooter 
} from "@/components/ui/drawer";
import { toast } from "sonner";

export default function AppLayout() {
  // Provide a default user object to prevent errors
  const { user = { name: "Guest User", email: "guest@example.com", avatar: "" }, logout = () => {} } = useAuth() || {};
  const { updateLastActivity } = useSecurity();
  const { t } = useI18n();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [showDevTools, setShowDevTools] = useState(false);
  const isMobile = useIsMobile();
  const deviceSize = useDeviceSize();
  const location = useLocation();
  const navigate = useNavigate();
  const isDev = process.env.NODE_ENV === 'development';

  // Get page title from current route
  const getPageTitle = () => {
    const path = location.pathname.split('/')[1];
    if (!path) return t('nav.dashboard');
    // Try to get translated title from i18n
    const translationKey = `nav.${path}`;
    const translated = t(translationKey);
    // If translation doesn't exist (key is returned), format the path name
    if (translated === translationKey) {
      return path.charAt(0).toUpperCase() + path.slice(1);
    }
    return translated;
  };

  // Handle window resize for responsive behavior
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      
      // Auto-collapse sidebar on small screens
      if (mobile && !sidebarCollapsed) {
        setSidebarCollapsed(true);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // Check on initial render
    
    return () => window.removeEventListener("resize", handleResize);
  }, [sidebarCollapsed]);

  // Handle activity tracking for analytics and record page views
  useEffect(() => {
    // End previous route timer
    endRouteChangeTimer(location.pathname);
    
    // Start new route timer
    startRouteChangeTimer();
    
    // Track page view
    trackEvent('page_view', {
      path: location.pathname,
      deviceType: isMobile ? 'mobile' : 'desktop',
      timestamp: new Date().toISOString()
    });
    
    // Record activity for session management
    updateLastActivity();
    
  }, [location.pathname, isMobile, updateLastActivity]);

  // Handle quick action clicks
  const handleProfileSettings = () => {
    navigate('/settings');
    trackEvent('navigation', { destination: 'settings', source: 'header_profile' });
    toast.success(t('success.navigation'));
  };

  const handleManageNotifications = () => {
    navigate('/settings');
    trackEvent('navigation', { destination: 'settings', source: 'header_notifications' });
    toast.success(t('success.navigation'));
  };

  const handleHelpSupport = () => {
    navigate('/support');
    trackEvent('navigation', { destination: 'support', source: 'header_help' });
    toast.success(t('success.navigation'));
  };

  const handleSignOut = () => {
    trackEvent('auth', { action: 'logout', source: 'header_profile' });
    logout();
    toast.success(t('success.logged_out'));
    navigate('/login');
  };

  // Toggle developer tools
  const toggleDevTools = () => {
    setShowDevTools(prev => !prev);
  };

  // Mobile bottom navigation items - Updated to include Tenant Fees instead of Finances
  const mobileNavItems = [
    { icon: Home, label: t('nav.dashboard'), path: "/dashboard" },
    { icon: User, label: t('nav.tenants'), path: "/tenants" },
    { icon: DoorOpen, label: t('nav.rooms'), path: "/rooms" },
    { icon: CreditCard, label: "Tenant Fees", path: "/tenant-fees" },
    { icon: Clipboard, label: "Mess", path: "/mess" },
  ];

  return (
    <SidebarProvider>
      <div className="h-screen flex flex-col md:flex-row w-full overflow-hidden bg-background">
        {!isMobile ? (
          <div className="md:h-screen md:flex-shrink-0">
            <AppSidebar />
          </div>
        ) : null}
        
        <main className="flex-1 flex flex-col overflow-hidden">
          <header className={cn(
            "app-header sticky top-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border/40 flex items-center gap-4",
            isMobile ? "p-3" : "p-3 md:p-4"
          )}>
            {isMobile ? (
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="p-0">
                  <AppSidebar />
                </SheetContent>
              </Sheet>
            ) : (
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => {
                  setSidebarCollapsed(!sidebarCollapsed);
                  trackEvent('ui_interaction', { 
                    action: sidebarCollapsed ? 'expand_sidebar' : 'collapse_sidebar'
                  });
                }}
                className="transition-transform ease-in-out hover:bg-accent/80"
              >
                <ChevronLeft className={`h-5 w-5 transition-transform ${sidebarCollapsed ? 'rotate-180' : ''}`} />
              </Button>
            )}
            
            {isMobile && (
              <h1 className="text-lg font-semibold">{getPageTitle()}</h1>
            )}
            
            {!isMobile && (
              <div className="relative hidden md:flex w-64 lg:w-96">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder={t('app.search')}
                  className="pl-9 w-full bg-background border-border/50 focus-visible:ring-primary/20"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (e.target.value.length > 2) {
                      trackEvent('search', { query: e.target.value });
                    }
                  }}
                />
              </div>
            )}
            
            <div className="flex-1" />
            
            {/* Add Support Button */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative mr-2 transition-colors hover:bg-accent/80" 
              asChild
            >
              <Link to="/support">
                <HelpCircle className="h-5 w-5 text-muted-foreground hover:text-primary" />
                <span className="sr-only">{t('nav.support')}</span>
              </Link>
            </Button>
            
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative transition-colors hover:bg-accent/80"
              onClick={() => {
                trackEvent('ui_interaction', { action: 'click_notifications' });
                toast.info("Notifications coming soon");
              }}
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 flex h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  className="relative h-9 w-9 rounded-full transition-opacity hover:opacity-80"
                >
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={user?.avatar} alt={user?.name} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {user?.name?.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-background border-border z-50 animate-fade-in">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user?.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user?.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer flex items-center gap-2 transition-colors" onClick={handleProfileSettings}>
                  <User className="h-4 w-4" />
                  {t('settings.profile')}
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer flex items-center gap-2 transition-colors" onClick={handleManageNotifications}>
                  <Bell className="h-4 w-4" />
                  {t('settings.notifications')}
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer flex items-center gap-2 transition-colors" onClick={handleHelpSupport}>
                  <HelpCircle className="h-4 w-4" />
                  {t('nav.support')}
                </DropdownMenuItem>
                {isDev && (
                  <DropdownMenuItem className="cursor-pointer flex items-center gap-2 transition-colors" onClick={toggleDevTools}>
                    <Settings className="h-4 w-4" />
                    Developer Tools
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer flex items-center gap-2 text-destructive transition-colors hover:text-destructive/90">
                  <LogOut className="h-4 w-4" />
                  {t('auth.logout')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </header>
          
          <div className={cn(
            "flex-1 overflow-auto p-4 md:p-6 lg:p-8 max-w-7xl mx-auto w-full animate-fade-in",
            isMobile && "has-bottom-nav pb-20" // Add padding for bottom nav
          )}>
            {/* Developer Tools Section (visible only in dev mode) */}
            {showDevTools && isDev && <PerformanceIndicator />}
            
            {/* Main Content */}
            <Outlet />
            
            {/* Footer with enhanced version info */}
            <div className="mt-8 pt-4 border-t border-border/30 flex justify-between items-center text-xs text-muted-foreground">
              <EnhancedVersionDisplay />
              <span>© {new Date().getFullYear()} PG Management</span>
            </div>
          </div>
          
          {/* Mobile bottom navigation bar - app-like experience */}
          {isMobile && (
            <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border/40 py-2 z-50 mobile-safe-bottom shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
              <div className="flex justify-around items-center">
                {mobileNavItems.map((item, i) => {
                  const isActive = location.pathname.startsWith(item.path);
                  const IconComponent = item.icon;
                  return (
                    <Link 
                      key={i} 
                      to={item.path}
                      className={`flex flex-col items-center justify-center p-2 transition-colors ${
                        isActive ? 'text-primary' : 'text-muted-foreground'
                      }`}
                      onClick={() => trackEvent('navigation', { destination: item.path, source: 'mobile_nav' })}
                    >
                      <IconComponent className="h-6 w-6" />
                      <span className="text-xs mt-1">{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </main>
      </div>
    </SidebarProvider>
  );
}

// Helper function from lib/utils.ts
const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');
