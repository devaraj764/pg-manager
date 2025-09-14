
import React, { useState } from 'react';
import { getVersionInfo, getEnvironment } from '@/lib/versioning';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, Info, Code, Server, Calendar } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

// Get build info from our versioning utility
const BUILD_INFO = {
  ...getVersionInfo(),
  buildId: `pgm_${Math.random().toString(36).substring(2, 10)}`,
  environment: getEnvironment(),
  commitHash: '7f8e921', // Sample commit hash
};

export function EnhancedVersionDisplay() {
  const [showDetails, setShowDetails] = useState(false);
  const versionInfo = getVersionInfo();
  const environment = BUILD_INFO.environment;
  
  // Get environment color
  const getEnvColor = () => {
    switch (environment) {
      case 'production':
        return 'bg-green-500/10 text-green-600 hover:bg-green-500/20';
      case 'staging':
        return 'bg-yellow-500/10 text-yellow-600 hover:bg-yellow-500/20';
      default:
        return 'bg-blue-500/10 text-blue-600 hover:bg-blue-500/20';
    }
  };
  
  return (
    <>
      <div className="flex items-center gap-2">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-7 px-2 text-xs" 
                onClick={() => setShowDetails(true)}
              >
                <Info className="h-3 w-3 mr-1" />
                v{versionInfo.version}
              </Button>
            </TooltipTrigger>
            <TooltipContent side="top">
              <p>View build information</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        
        <Badge variant="outline" className={`text-xs px-2 py-0 h-5 ${getEnvColor()}`}>
          {environment}
        </Badge>
      </div>
      
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Build Information</DialogTitle>
            <DialogDescription>
              Details about the current application version
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Code className="h-4 w-4 text-primary" />
                Version
              </div>
              <div className="text-sm">{BUILD_INFO.version}</div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Server className="h-4 w-4 text-primary" />
                Environment
              </div>
              <Badge className={getEnvColor()}>{BUILD_INFO.environment}</Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Calendar className="h-4 w-4 text-primary" />
                Build Date
              </div>
              <div className="text-sm">
                {new Date(BUILD_INFO.buildDate).toLocaleString()}
              </div>
            </div>
            
            <div className="bg-muted/50 border rounded-md p-3 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Build ID:</span>
                <span>{BUILD_INFO.buildId}</span>
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-muted-foreground">Commit:</span>
                <span>{BUILD_INFO.commitHash}</span>
              </div>
            </div>
          </div>
          
          <div className="mt-4 text-xs text-muted-foreground text-center">
            © 2025 PG Management System - All rights reserved
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
