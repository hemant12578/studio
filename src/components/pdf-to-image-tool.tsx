"use client";

import React, { useState } from 'react';
import { FileUpload } from './file-upload';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Label } from '@/components/ui/label';
import { FileText, Download } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

export function PdfToImageTool() {
  const [file, setFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [processed, setProcessed] = useState(false);
  const [progress, setProgress] = useState(0);
  const { toast } = useToast();

  const handleFileUpload = (uploaded: File[]) => {
    const pdfFile = uploaded.find(f => f.type === 'application/pdf');
    if (pdfFile) {
      setFile(pdfFile);
      setProcessed(false);
      setProcessing(false);
    }
  };

  const handleProcess = () => {
    if (!file) return;
    setProcessing(true);
    setProgress(0);
    setProcessed(false);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setProcessing(false);
          setProcessed(true);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleDownload = () => {
    toast({
        title: "Download Started",
        description: "Downloading images as a ZIP file.",
    });
  };

  return (
    <div className="space-y-8">
      {!file && (
        <FileUpload onFilesUpload={handleFileUpload} accept="application/pdf" multiple={false} />
      )}

      {file && !processing && !processed && (
        <Card>
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center gap-4 p-2 border rounded-md bg-secondary/50">
              <FileText className="h-8 w-8 text-primary" />
              <div className="flex-1">
                <p className="font-mono text-sm truncate">{file.name}</p>
                <p className="text-xs text-muted-foreground">{Math.round(file.size / 1024)} KB</p>
              </div>
              <Button variant="outline" onClick={() => setFile(null)}>Change PDF</Button>
            </div>
            <Button onClick={handleProcess} disabled={processing} className="w-full md:w-auto">
              {processing ? 'Converting...' : 'Convert to Images'}
            </Button>
          </CardContent>
        </Card>
      )}

      {processing && (
        <Card>
          <CardContent className="p-6">
            <Label className="font-semibold">Converting to Images...</Label>
            <Progress value={progress} className="mt-2" />
          </CardContent>
        </Card>
      )}

      {processed && (
        <Card className="bg-primary/10 border-primary/20">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-lg font-semibold text-primary">Conversion Complete!</h3>
                <p className="text-sm text-primary/80">Your PDF has been converted to images.</p>
              </div>
              <Button onClick={handleDownload}>
                <Download className="mr-2 h-4 w-4" />
                Download All Images (.zip)
              </Button>
            </div>
             <h4 className="font-semibold mb-4">Preview (3 pages)</h4>
             <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="relative aspect-[4/5] bg-muted rounded-md overflow-hidden shadow-md">
                        <Image src={`https://placehold.co/400x500.png?id=${i}`} data-ai-hint="document page" alt={`Page ${i + 1}`} fill className="object-contain" />
                        <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-center text-xs py-1">Page {i + 1}</div>
                    </div>
                ))}
             </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
