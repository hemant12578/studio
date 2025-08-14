"use client";

import React, { useState, useCallback } from 'react';
import { UploadCloud } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileUploadProps {
  onFilesUpload: (files: File[]) => void;
  accept: string;
  multiple?: boolean;
}

export function FileUpload({ onFilesUpload, accept, multiple = true }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    if (files && files.length > 0) {
      onFilesUpload(files);
    }
  }, [onFilesUpload]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files && files.length > 0) {
      onFilesUpload(files);
    }
  };

  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center w-full p-8 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-200 ease-in-out",
        isDragging ? "border-primary bg-accent" : "border-border hover:border-primary/50 hover:bg-accent/50"
      )}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onClick={() => document.getElementById(accept)?.click()}
    >
      <input
        id={accept}
        type="file"
        className="hidden"
        accept={accept}
        multiple={multiple}
        onChange={handleFileChange}
      />
      <div className="flex flex-col items-center text-center pointer-events-none">
        <UploadCloud className="w-12 h-12 text-muted-foreground" />
        <p className="mt-4 text-lg font-semibold text-foreground">
          Drag & drop files here, or click to select
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Accepted: {accept.replaceAll(',', ', ')}
        </p>
      </div>
    </div>
  );
}
