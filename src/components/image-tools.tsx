"use client";

import React, { useState, useEffect } from 'react';
import { FileUpload } from './file-upload';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { X, Download } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

interface UploadedFile {
  file: File;
  preview: string;
}

export function ImageTools() {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [width, setWidth] = useState('1920');
  const [height, setHeight] = useState('1080');
  const [format, setFormat] = useState('png');
  const [processing, setProcessing] = useState(false);
  const [processedFiles, setProcessedFiles] = useState(false);
  const [progress, setProgress] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    return () => {
      files.forEach(f => URL.revokeObjectURL(f.preview));
    };
  }, [files]);
  
  const handleFilesUpload = (uploaded: File[]) => {
    const imageFiles = uploaded.filter(file => file.type.startsWith('image/'));
    if (imageFiles.length === 0) return;

    const newFiles = imageFiles.map(file => ({ file, preview: URL.createObjectURL(file) }));
    setFiles(prev => [...prev, ...newFiles]);
    setProcessedFiles(false);
  };

  const handleRemoveFile = (fileName: string) => {
    setFiles(prev => {
      const fileToRevoke = prev.find(f => f.file.name === fileName);
      if(fileToRevoke) URL.revokeObjectURL(fileToRevoke.preview);
      return prev.filter(f => f.file.name !== fileName);
    });
  };

  const handleProcess = () => {
    if (files.length === 0) return;
    setProcessing(true);
    setProgress(0);
    setProcessedFiles(false);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setProcessing(false);
          setProcessedFiles(true);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleDownload = () => {
    toast({
      title: "Download Started",
      description: `Downloading ${files.length} files as ${format.toUpperCase()} with dimensions ${width}x${height}`,
    });
  };

  return (
    <div className="space-y-8">
      <FileUpload onFilesUpload={handleFilesUpload} accept="image/png,image/jpeg,image/webp,image/gif" />

      {files.length > 0 && (
        <>
          <Card>
            <CardContent className="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {files.map(f => (
                <div key={f.file.name} className="relative group aspect-square">
                  <Image src={f.preview} alt={f.file.name} width={150} height={150} className="object-cover w-full h-full rounded-md" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-md">
                    <Button variant="destructive" size="icon" onClick={() => handleRemoveFile(f.file.name)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-xs truncate absolute bottom-1 left-1 right-1 bg-black/50 text-white px-1 py-0.5 rounded-b-md">{f.file.name}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                <div className="space-y-2">
                  <Label htmlFor="width">Width (px)</Label>
                  <Input id="width" placeholder="e.g., 1920" value={width} onChange={e => setWidth(e.target.value)} type="number" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="height">Height (px)</Label>
                  <Input id="height" placeholder="e.g., 1080" value={height} onChange={e => setHeight(e.target.value)} type="number" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="format">Output Format</Label>
                  <Select value={format} onValueChange={setFormat}>
                    <SelectTrigger id="format">
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="png">PNG</SelectItem>
                      <SelectItem value="jpeg">JPEG</SelectItem>
                      <SelectItem value="webp">WEBP</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button onClick={handleProcess} disabled={processing || files.length === 0} className="w-full md:w-auto">
                {processing ? 'Processing...' : `Resize & Convert ${files.length} Image(s)`}
              </Button>
            </CardContent>
          </Card>
        </>
      )}

      {processing && (
        <Card>
          <CardContent className="p-6">
            <Label className="font-semibold">Processing your images...</Label>
            <Progress value={progress} className="mt-2" />
          </CardContent>
        </Card>
      )}

      {processedFiles && (
        <Card className="bg-primary/10 border-primary/20">
          <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-primary">Conversion Complete!</h3>
              <p className="text-sm text-primary/80">Your images have been successfully processed.</p>
            </div>
            <Button onClick={handleDownload}>
              <Download className="mr-2 h-4 w-4" />
              Download All
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
