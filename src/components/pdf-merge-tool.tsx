"use client";

import React, { useState } from 'react';
import { FileUpload } from './file-upload';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Label } from '@/components/ui/label';
import { FileText, X, ArrowUp, ArrowDown, Download, GripVertical } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface UploadedPdf {
  file: File;
  id: string;
}

export function PdfMergeTool() {
  const [files, setFiles] = useState<UploadedPdf[]>([]);
  const [processing, setProcessing] = useState(false);
  const [processedFile, setProcessedFile] = useState(false);
  const [progress, setProgress] = useState(0);
  const { toast } = useToast();

  const handleFilesUpload = (uploaded: File[]) => {
    const pdfFiles = uploaded.filter(file => file.type === 'application/pdf');
    if (pdfFiles.length === 0) return;
    const newFiles = pdfFiles.map(file => ({ file, id: crypto.randomUUID() }));
    setFiles(prev => [...prev, ...newFiles]);
    setProcessedFile(false);
  };
  
  const handleRemoveFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const moveFile = (index: number, direction: 'up' | 'down') => {
    const newFiles = [...files];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newFiles.length) return;
    [newFiles[index], newFiles[targetIndex]] = [newFiles[targetIndex], newFiles[index]];
    setFiles(newFiles);
  };

  const handleProcess = () => {
    if (files.length < 2) {
      toast({
        variant: "destructive",
        title: "Not enough files",
        description: "Please upload at least two PDFs to merge.",
      });
      return;
    }
    setProcessing(true);
    setProgress(0);
    setProcessedFile(false);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setProcessing(false);
          setProcessedFile(true);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleDownload = () => {
    toast({
      title: "Download Started",
      description: "Downloading your merged PDF.",
    });
  };

  return (
    <div className="space-y-8">
      <FileUpload onFilesUpload={handleFilesUpload} accept="application/pdf" />

      {files.length > 0 && (
        <>
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold">Files to Merge (in order)</h3>
              <ul className="space-y-2">
                {files.map((f, index) => (
                  <li key={f.id} className="flex items-center gap-4 p-2 border rounded-md bg-secondary/50">
                    <GripVertical className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                    <FileText className="h-6 w-6 text-primary" />
                    <span className="flex-1 font-mono text-sm truncate">{f.file.name}</span>
                    <span className="text-sm text-muted-foreground">{Math.round(f.file.size / 1024)} KB</span>
                    <div className="flex gap-1">
                      <Button aria-label="Move up" variant="ghost" size="icon" disabled={index === 0} onClick={() => moveFile(index, 'up')}>
                        <ArrowUp className="h-4 w-4" />
                      </Button>
                       <Button aria-label="Move down" variant="ghost" size="icon" disabled={index === files.length - 1} onClick={() => moveFile(index, 'down')}>
                        <ArrowDown className="h-4 w-4" />
                      </Button>
                      <Button aria-label="Remove file" variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleRemoveFile(f.id)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
              <Button onClick={handleProcess} disabled={processing || files.length < 2} className="w-full md:w-auto">
                {processing ? 'Merging...' : `Merge ${files.length} PDFs`}
              </Button>
            </CardContent>
          </Card>
        </>
      )}

      {processing && (
        <Card>
          <CardContent className="p-6">
            <Label className="font-semibold">Merging your PDFs...</Label>
            <Progress value={progress} className="mt-2" />
          </CardContent>
        </Card>
      )}

      {processedFile && (
        <Card className="bg-primary/10 border-primary/20">
          <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-primary">Merge Complete!</h3>
              <p className="text-sm text-primary/80">Your PDF has been successfully created.</p>
            </div>
            <Button onClick={handleDownload}>
              <Download className="mr-2 h-4 w-4" />
              Download Merged PDF
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
