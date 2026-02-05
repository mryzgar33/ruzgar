import React from 'react';

export enum ToolType {
  DASHBOARD = 'DASHBOARD',
  PDF_CONVERTER = 'PDF_CONVERTER',
  VIDEO_DOWNLOADER = 'VIDEO_DOWNLOADER',
  BG_REMOVER = 'BG_REMOVER',
  AI_ASSISTANT = 'AI_ASSISTANT'
}

export interface NavItem {
  id: ToolType;
  label: string;
  icon: React.ReactNode;
  description: string;
}

export interface UploadedFile {
  id: string;
  file: File;
  previewUrl: string;
}