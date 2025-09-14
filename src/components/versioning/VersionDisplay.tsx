
import React, { useEffect, useState } from "react";
import { getVersionString, checkForUpdates, ChangelogEntry, getAllReleaseNotes } from "@/lib/versioning";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { toast } from "sonner";
import { Info, Star, Bug, Shield, Zap, ArrowUpCircle, AlertCircle } from "lucide-react";

export function VersionDisplay() {
  const [showUpdateNotice, setShowUpdateNotice] = useState(false);
  const [latestVersion, setLatestVersion] = useState<string | undefined>(undefined);
  const [changelog, setChangelog] = useState<ChangelogEntry[]>([]);
  
  useEffect(() => {
    // Load changelog
    setChangelog(getAllReleaseNotes());
    
    // Check for updates
    const checkUpdate = async () => {
      try {
        const { hasUpdate, latestVersion } = await checkForUpdates();
        
        if (hasUpdate && latestVersion) {
          setShowUpdateNotice(true);
          setLatestVersion(latestVersion);
        }
      } catch (error) {
        console.error("Failed to check for updates:", error);
      }
    };
    
    checkUpdate();
    
    // Check periodically (every 6 hours)
    const interval = setInterval(checkUpdate, 6 * 60 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);
  
  const handleDismissUpdate = () => {
    setShowUpdateNotice(false);
    localStorage.setItem("dismissed_update", latestVersion || "");
  };
  
  const getChangeTypeIcon = (type: string) => {
    switch (type) {
      case 'feature':
        return <Star className="h-4 w-4 text-blue-500" />;
      case 'improvement':
        return <ArrowUpCircle className="h-4 w-4 text-green-500" />;
      case 'bugfix':
        return <Bug className="h-4 w-4 text-amber-500" />;
      case 'security':
        return <Shield className="h-4 w-4 text-purple-500" />;
      case 'performance':
        return <Zap className="h-4 w-4 text-orange-500" />;
      default:
        return <Info className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <>
      {/* Version indicator in footer */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="sm" className="h-auto py-1 px-2 text-xs">
            v{getVersionString()}
          </Button>
        </SheetTrigger>
        <SheetContent className="w-[400px] sm:max-w-none overflow-auto">
          <SheetHeader>
            <SheetTitle>Release Notes</SheetTitle>
            <SheetDescription>
              PG Management System version history and updates
            </SheetDescription>
          </SheetHeader>
          
          <div className="mt-6 space-y-8">
            {changelog.map((release) => (
              <div key={release.version} className="border-b pb-6 last:border-0">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">Version {release.version}</h3>
                    {release.version === getVersionString() && (
                      <Badge variant="outline" className="ml-2">Current</Badge>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground">{release.date}</span>
                </div>
                
                <ul className="space-y-3">
                  {release.changes.map((change, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-0.5">{getChangeTypeIcon(change.type)}</span>
                      <div>
                        <span className="capitalize text-xs font-medium text-muted-foreground">
                          {change.type}
                        </span>
                        <p className="text-sm">{change.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </SheetContent>
      </Sheet>
      
      {/* Update notification */}
      {showUpdateNotice && latestVersion && (
        <div className="fixed bottom-4 right-4 max-w-sm bg-background border rounded-lg shadow-lg p-4 animate-fade-in z-50">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-blue-100 rounded-full">
              <AlertCircle className="h-5 w-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium mb-1">New Version Available</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Version {latestVersion} is now available with new features and improvements.
              </p>
              <div className="flex justify-end gap-2">
                <Button variant="ghost" size="sm" onClick={handleDismissUpdate}>
                  Dismiss
                </Button>
                <Button size="sm" onClick={() => {
                  toast.success("Update initiated. The system will refresh shortly.");
                  // In production, this would trigger the actual update process
                  setTimeout(() => handleDismissUpdate(), 2000);
                }}>
                  Update Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
