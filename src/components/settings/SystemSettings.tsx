
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Loader2, Download, Upload, Trash2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const SystemSettings = () => {
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [language, setLanguage] = useState("english");
  const [autoBackup, setAutoBackup] = useState(true);
  const [dataRetention, setDataRetention] = useState("1year");

  const handleExportData = async () => {
    setIsExporting(true);
    try {
      // Simulate export
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast.success("Data exported successfully!");
    } catch (error) {
      toast.error("Failed to export data");
    } finally {
      setIsExporting(false);
    }
  };

  const handleImportData = async () => {
    setIsImporting(true);
    try {
      // Simulate import
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success("Data imported successfully!");
    } catch (error) {
      toast.error("Failed to import data");
    } finally {
      setIsImporting(false);
    }
  };

  const handleResetSystem = async () => {
    setIsResetting(true);
    try {
      // Simulate reset
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success("System reset successfully!");
      setConfirmReset(false);
    } catch (error) {
      toast.error("Failed to reset system");
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>System Preferences</CardTitle>
          <CardDescription>
            Configure general system settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="language">Language</Label>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger id="language">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="english">English</SelectItem>
                <SelectItem value="hindi">Hindi</SelectItem>
                <SelectItem value="tamil">Tamil</SelectItem>
                <SelectItem value="telugu">Telugu</SelectItem>
                <SelectItem value="malayalam">Malayalam</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="data-retention">Data Retention Period</Label>
            <Select value={dataRetention} onValueChange={setDataRetention}>
              <SelectTrigger id="data-retention">
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3months">3 Months</SelectItem>
                <SelectItem value="6months">6 Months</SelectItem>
                <SelectItem value="1year">1 Year</SelectItem>
                <SelectItem value="2years">2 Years</SelectItem>
                <SelectItem value="forever">Keep Forever</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center justify-between pt-2">
            <div className="space-y-0.5">
              <Label htmlFor="auto-backup">Automatic Backups</Label>
              <p className="text-sm text-muted-foreground">
                Schedule regular backups of your data
              </p>
            </div>
            <Switch
              id="auto-backup"
              checked={autoBackup}
              onCheckedChange={setAutoBackup}
            />
          </div>
        </CardContent>
        <CardFooter className="justify-end">
          <Button 
            onClick={() => toast.success("System preferences saved!")}
          >
            Save Preferences
          </Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Data Management</CardTitle>
          <CardDescription>
            Export, import, or reset your system data
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center justify-center space-y-3 text-center">
                  <Download className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-medium">Export Data</h3>
                    <p className="text-xs text-muted-foreground">
                      Download a backup of all your system data
                    </p>
                  </div>
                  <Button
                    className="mt-2"
                    onClick={handleExportData}
                    disabled={isExporting}
                  >
                    {isExporting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Exporting...
                      </>
                    ) : (
                      "Export Data"
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center justify-center space-y-3 text-center">
                  <Upload className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-medium">Import Data</h3>
                    <p className="text-xs text-muted-foreground">
                      Restore your system from a previous backup
                    </p>
                  </div>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        className="mt-2"
                        disabled={isImporting}
                      >
                        {isImporting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Importing...
                          </>
                        ) : (
                          "Import Data"
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80">
                      <div className="grid gap-4">
                        <div className="space-y-2">
                          <h4 className="font-medium">Import Data</h4>
                          <p className="text-sm text-muted-foreground">
                            This will replace all your current data with the imported data.
                          </p>
                        </div>
                        <div className="grid gap-2">
                          <input
                            type="file"
                            className="cursor-pointer rounded-md border text-sm shadow-sm"
                          />
                          <Button onClick={handleImportData}>
                            Upload and Import
                          </Button>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-destructive/20">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center justify-center space-y-3 text-center">
                <Trash2 className="h-8 w-8 text-destructive" />
                <div>
                  <h3 className="font-medium">Reset System</h3>
                  <p className="text-xs text-muted-foreground">
                    Reset all system data to factory defaults. This action cannot be undone.
                  </p>
                </div>
                <Dialog open={confirmReset} onOpenChange={setConfirmReset}>
                  <DialogTrigger asChild>
                    <Button
                      variant="destructive"
                      className="mt-2"
                    >
                      Reset System
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Are you absolutely sure?</DialogTitle>
                      <DialogDescription>
                        This action cannot be undone. This will permanently delete all your data 
                        and reset the system to its factory defaults.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                      <p className="text-sm font-medium text-destructive">
                        Please type "RESET" to confirm:
                      </p>
                      <input
                        type="text"
                        className="mt-2 w-full rounded-md border px-3 py-2 text-sm"
                        placeholder="Type RESET here"
                      />
                    </div>
                    <DialogFooter>
                      <Button 
                        variant="outline" 
                        onClick={() => setConfirmReset(false)}
                      >
                        Cancel
                      </Button>
                      <Button
                        variant="destructive"
                        onClick={handleResetSystem}
                        disabled={isResetting}
                      >
                        {isResetting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Resetting...
                          </>
                        ) : (
                          "Yes, Reset Everything"
                        )}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
};

export default SystemSettings;
