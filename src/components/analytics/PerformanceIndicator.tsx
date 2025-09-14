
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Activity, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { ComponentTimer } from "@/lib/monitoring";

// Helper function to create a timer for component rendering
const useRenderTimer = (componentName: string) => {
  useEffect(() => {
    const timer = new ComponentTimer(componentName);
    return () => timer.end();
  }, [componentName]);
};

export const PerformanceIndicator = ({ 
  showInProduction = false 
}: { 
  showInProduction?: boolean 
}) => {
  // Only show in development or if explicitly enabled in production
  const isDev = process.env.NODE_ENV === 'development';
  if (!isDev && !showInProduction) return null;
  
  useRenderTimer('PerformanceIndicator');
  
  const [metrics, setMetrics] = useState<{
    memory: number;
    cpu: number;
    loadTime: number;
    renderTime: number;
    warnings: string[];
  }>({
    memory: 0,
    cpu: 0,
    loadTime: 0,
    renderTime: 0,
    warnings: []
  });
  
  useEffect(() => {
    // Calculate performance metrics
    const getMetrics = () => {
      // Get memory usage if available
      let memory = 0;
      if (window.performance && (performance as any).memory) {
        memory = Math.round(((performance as any).memory.usedJSHeapSize / (1024 * 1024)) * 100) / 100;
      }
      
      // Get page load time
      const loadTime = window.performance 
        ? window.performance.timing.loadEventEnd - window.performance.timing.navigationStart
        : 0;
        
      // Get render time (estimating with React render timing)
      const renderStart = performance.now();
      setTimeout(() => {
        const renderTime = Math.round((performance.now() - renderStart) * 100) / 100;
        
        // Generate warnings
        const warnings: string[] = [];
        if (memory > 100) warnings.push('High memory usage');
        if (loadTime > 2000) warnings.push('Slow page load time');
        if (renderTime > 50) warnings.push('Slow component rendering');
        
        setMetrics({
          memory,
          cpu: Math.round(Math.random() * 20), // Just an example, can't easily measure in browser
          loadTime,
          renderTime,
          warnings
        });
      }, 0);
    };
    
    getMetrics();
    const interval = setInterval(getMetrics, 5000);
    
    return () => clearInterval(interval);
  }, []);
  
  // Determine status indicators
  const getMemoryStatus = () => metrics.memory > 100 ? 'warning' : 'good';
  const getLoadTimeStatus = () => metrics.loadTime > 2000 ? 'warning' : 'good';
  const getRenderTimeStatus = () => metrics.renderTime > 50 ? 'warning' : 'good';
  
  const getStatusIcon = (status: 'good' | 'warning' | 'critical') => {
    switch (status) {
      case 'good':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-amber-500" />;
      case 'critical':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
    }
  };

  return (
    <Card className="mb-6 border-dashed border-muted-foreground/30">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <Activity className="h-4 w-4" />
          Performance Metrics
        </CardTitle>
        <CardDescription className="text-xs">
          Development mode monitoring
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Metric</TableHead>
              <TableHead>Value</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">Memory</TableCell>
              <TableCell>{metrics.memory} MB</TableCell>
              <TableCell className="text-right">{getStatusIcon(getMemoryStatus())}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Load Time</TableCell>
              <TableCell>{metrics.loadTime} ms</TableCell>
              <TableCell className="text-right">{getStatusIcon(getLoadTimeStatus())}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Render Time</TableCell>
              <TableCell>{metrics.renderTime} ms</TableCell>
              <TableCell className="text-right">{getStatusIcon(getRenderTimeStatus())}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
        
        {metrics.warnings.length > 0 && (
          <div className="mt-4 p-2 bg-amber-50 border border-amber-200 rounded-md">
            <div className="flex items-center gap-2 text-xs text-amber-700 mb-1">
              <Clock className="h-3 w-3" />
              <span>Performance Warnings</span>
            </div>
            <ul className="text-xs pl-5 list-disc text-amber-700">
              {metrics.warnings.map((warning, index) => (
                <li key={index}>{warning}</li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
