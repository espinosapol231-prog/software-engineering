import { useState, useEffect } from "react";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Button } from "./ui/button";
import { Database, X, ExternalLink, Copy, Check } from "lucide-react";

export function DatabaseSetupBanner() {
  const [isDismissed, setIsDismissed] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Check if user has dismissed the banner
    const dismissed = localStorage.getItem('db-setup-banner-dismissed');
    if (dismissed === 'true') {
      setIsDismissed(true);
    } else {
      // Show banner after a short delay
      setTimeout(() => setShowBanner(true), 1500);
    }
  }, []);

  const handleDismiss = () => {
    setIsDismissed(true);
    localStorage.setItem('db-setup-banner-dismissed', 'true');
  };

  const handleCopyInstructions = () => {
    const instructions = `Database Setup Instructions:

1. Open Supabase SQL Editor:
   https://supabase.com/dashboard/project/cdmrcktlgyncrddqjyab/sql

2. Copy the entire content from:
   /supabase/schema.sql

3. Paste it into the SQL Editor

4. Click "Run" button

5. Refresh your application

Done! Your database is ready.`;
    
    navigator.clipboard.writeText(instructions);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isDismissed || !showBanner) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-md animate-in slide-in-from-bottom-5">
      <Alert className="border-2 border-blue-500 bg-gradient-to-br from-blue-50 to-purple-50 shadow-2xl">
        <Database className="h-5 w-5 text-blue-600" />
        <Button
          variant="ghost"
          size="sm"
          onClick={handleDismiss}
          className="absolute right-2 top-2 h-6 w-6 p-0 text-blue-600 hover:bg-blue-100"
        >
          <X className="h-4 w-4" />
        </Button>
        <AlertTitle className="text-blue-900 pr-8">🚀 Database Setup Required</AlertTitle>
        <AlertDescription className="text-blue-800 space-y-3">
          <p className="text-sm">
            <strong>First time setup:</strong> Run the database schema to enable all features:
          </p>
          <ol className="text-xs space-y-1.5 ml-4 list-decimal bg-white/50 p-3 rounded-lg">
            <li>Click "Open SQL Editor" below</li>
            <li>Open file <code className="bg-blue-100 px-1.5 py-0.5 rounded font-mono">/supabase/schema.sql</code></li>
            <li>Copy all SQL code and paste in editor</li>
            <li>Click "Run" button</li>
            <li>Refresh this page ✨</li>
          </ol>
          <div className="flex flex-col gap-2 pt-1">
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="default"
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                onClick={() => {
                  window.open('https://supabase.com/dashboard/project/cdmrcktlgyncrddqjyab/sql', '_blank');
                }}
              >
                <ExternalLink className="h-3 w-3 mr-1" />
                Open SQL Editor
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-blue-600 text-blue-600 hover:bg-blue-100"
                onClick={handleCopyInstructions}
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 mr-1" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3 mr-1" />
                    Copy Steps
                  </>
                )}
              </Button>
            </div>
            <Button
              size="sm"
              variant="ghost"
              className="text-blue-600 hover:bg-blue-100 text-xs"
              onClick={() => {
                window.open('/START_HERE.md', '_blank');
              }}
            >
              📖 View Complete Setup Guide
            </Button>
          </div>
        </AlertDescription>
      </Alert>
    </div>
  );
}