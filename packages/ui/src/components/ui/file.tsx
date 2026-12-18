"use client";

import * as React from "react";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Card } from "../ui/card";
import {
  FileText,
  FileImage,
  FileVideo,
  FileAudio,
  FileArchive,
  FileCode,
  FileSpreadsheet,
  FileType,
  FileText as FilePdf,
  Download,
  Eye,
  Trash2,
  MoreHorizontal,
  Upload,
  X,
  Check,
  AlertCircle,
  Loader2,
} from "lucide-react";

export interface FileItem {
  id: string;
  name: string;
  size: number;
  type: string;
  category?: string;
  url?: string;
  thumbnailUrl?: string;
  uploadedAt?: string;
  uploadedBy?: string;
  status?: "pending" | "uploading" | "completed" | "error";
  progress?: number;
  error: string | undefined;
}

export interface FileTypeIconProps {
  type: string;
  className?: string;
}

export function FileTypeIcon({ type, className }: FileTypeIconProps) {
  const mimeType = type.toLowerCase();
  let Icon: React.ComponentType<{ className?: string }> = FileText;
  let color = "text-muted-foreground";

  if (mimeType.startsWith("image/")) {
    Icon = FileImage;
    color = "text-green-600";
  } else if (mimeType.startsWith("video/")) {
    Icon = FileVideo;
    color = "text-purple-600";
  } else if (mimeType.startsWith("audio/")) {
    Icon = FileAudio;
    color = "text-orange-600";
  } else if (
    mimeType.includes("zip") ||
    mimeType.includes("rar") ||
    mimeType.includes("7z") ||
    mimeType.includes("tar") ||
    mimeType.includes("gzip")
  ) {
    Icon = FileArchive;
    color = "text-amber-600";
  } else if (
    mimeType.includes("javascript") ||
    mimeType.includes("typescript") ||
    mimeType.includes("json") ||
    mimeType.includes("xml") ||
    mimeType.includes("html") ||
    mimeType.includes("css") ||
    mimeType.endsWith(".js") ||
    mimeType.endsWith(".ts") ||
    mimeType.endsWith(".jsx") ||
    mimeType.endsWith(".tsx")
  ) {
    Icon = FileCode;
    color = "text-yellow-600";
  } else if (
    mimeType.includes("spreadsheet") ||
    mimeType.includes("excel") ||
    mimeType.includes("csv") ||
    mimeType.endsWith(".xlsx") ||
    mimeType.endsWith(".xls") ||
    mimeType.endsWith(".csv")
  ) {
    Icon = FileSpreadsheet;
    color = "text-green-600";
  } else if (
    mimeType.includes("presentation") ||
    mimeType.includes("powerpoint") ||
    mimeType.endsWith(".pptx") ||
    mimeType.endsWith(".ppt")
  ) {
    Icon = FileType;
    color = "text-orange-600";
  } else if (mimeType.includes("pdf") || mimeType.endsWith(".pdf")) {
    Icon = FilePdf;
    color = "text-red-600";
  } else if (mimeType.includes("text") || mimeType.endsWith(".txt") || mimeType.endsWith(".md")) {
    Icon = FileText;
    color = "text-blue-600";
  }

  return <Icon className={cn("h-5 w-5", color, className)} aria-hidden="true" />;
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export function getFileExtension(filename: string): string {
  return filename.slice(((filename.lastIndexOf(".") - 1) >>> 0) + 2).toLowerCase();
}

export function getFileCategory(type: string): string {
  const mimeType = type.toLowerCase();
  if (mimeType.startsWith("image/")) return "Imagem";
  if (mimeType.startsWith("video/")) return "Vídeo";
  if (mimeType.startsWith("audio/")) return "Áudio";
  if (mimeType.includes("pdf")) return "PDF";
  if (mimeType.includes("spreadsheet") || mimeType.includes("excel") || mimeType.includes("csv"))
    return "Planilha";
  if (mimeType.includes("presentation") || mimeType.includes("powerpoint")) return "Apresentação";
  if (mimeType.includes("zip") || mimeType.includes("rar") || mimeType.includes("archive"))
    return "Arquivo";
  if (mimeType.includes("text") || mimeType.endsWith(".txt") || mimeType.endsWith(".md"))
    return "Texto";
  if (
    mimeType.includes("javascript") ||
    mimeType.includes("typescript") ||
    mimeType.includes("code")
  )
    return "Código";
  return "Documento";
}

export interface FileItemProps {
  file: FileItem;
  onDownload: ((file: FileItem) => void) | undefined;
  onPreview: ((file: FileItem) => void) | undefined;
  onRemove: ((file: FileItem) => void) | undefined;
  onRetry: ((file: FileItem) => void) | undefined;
  showActions?: boolean;
  removable?: boolean;
  downloadable?: boolean;
  previewable?: boolean;
  className?: string;
}

export function FileItemComponent({
  file,
  onDownload,
  onPreview,
  onRemove,
  onRetry,
  showActions = true,
  removable = true,
  downloadable = true,
  previewable = true,
  className,
}: FileItemProps) {
  const isImage = file.type.startsWith("image/");
  const isPdf = file.type.includes("pdf");
  const canPreview = (isImage || isPdf) && previewable && file.url;

  const handlePreview = () => {
    if (canPreview && file.url) {
      onPreview?.(file);
    }
  };

  const handleDownload = () => {
    if (downloadable) {
      onDownload?.(file);
    }
  };

  const handleRemove = () => {
    if (removable) {
      onRemove?.(file);
    }
  };

  const handleRetry = () => {
    if (file.status === "error") {
      onRetry?.(file);
    }
  };

  return (
    <Card
      className={cn(
        "flex flex-row items-center gap-4 p-3 transition-shadow hover:shadow-md",
        className,
      )}
    >
      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
        {file.thumbnailUrl && file.status === "completed" ? (
          <img
            src={file.thumbnailUrl}
            alt=""
            className="w-full h-full object-cover"
            aria-hidden="true"
          />
        ) : (
          <FileTypeIcon type={file.type} className="h-6 w-6" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h4 className="font-medium truncate">{file.name}</h4>
          {file.category && (
            <Badge variant="outline" className="text-xs">
              {file.category}
            </Badge>
          )}
          {file.status === "error" && (
            <Badge variant="destructive" className="text-xs">
              Erro
            </Badge>
          )}
          {file.status === "uploading" && (
            <Badge variant="secondary" className="text-xs">
              Enviando
            </Badge>
          )}
          {file.status === "pending" && (
            <Badge variant="outline" className="text-xs">
              Pendente
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
          <span>{formatFileSize(file.size)}</span>
          {file.uploadedAt && <span>{new Date(file.uploadedAt).toLocaleDateString("pt-BR")}</span>}
          {file.uploadedBy && <span>por {file.uploadedBy}</span>}
        </div>

        {(file.status === "uploading" || file.status === "pending") &&
          file.progress !== undefined && (
            <div className="mt-2 w-full">
              <Progress value={file.progress} className="h-1.5" />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>{file.progress}%</span>
                <span>
                  {formatFileSize(Math.round(file.size * (file.progress / 100)))} de{" "}
                  {formatFileSize(file.size)}
                </span>
              </div>
            </div>
          )}

        {file.status === "error" && file.error && (
          <div className="mt-2 flex items-center gap-1 text-sm text-destructive">
            <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
            <span>{file.error}</span>
            {onRetry && (
              <Button variant="ghost" size="sm" className="h-6 px-2 py-0" onClick={handleRetry}>
                Tentar novamente
              </Button>
            )}
          </div>
        )}
      </div>

      {showActions && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="Mais opções">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {canPreview && (
              <DropdownMenuItem onClick={handlePreview} className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                Visualizar
              </DropdownMenuItem>
            )}
            {downloadable && file.url && file.status === "completed" && (
              <DropdownMenuItem onClick={handleDownload} className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Baixar
              </DropdownMenuItem>
            )}
            {removable && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleRemove}
                  className="flex items-center gap-2 text-destructive focus:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                  Remover
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </Card>
  );
}

export interface FileListProps {
  files: FileItem[];
  onDownload?: (file: FileItem) => void;
  onPreview?: (file: FileItem) => void;
  onRemove?: (file: FileItem) => void;
  onRetry?: (file: FileItem) => void;
  emptyMessage?: string;
  className?: string;
  showActions?: boolean;
  removable?: boolean;
  downloadable?: boolean;
  previewable?: boolean;
  layout?: "list" | "grid";
}

export function FileList({
  files,
  onDownload,
  onPreview,
  onRemove,
  onRetry,
  emptyMessage = "Nenhum arquivo",
  className,
  showActions = true,
  removable = true,
  downloadable = true,
  previewable = true,
  layout = "list",
}: FileListProps) {
  if (files.length === 0) {
    return (
      <div className={cn("text-center py-12", className)}>
        <FileText className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
        <p className="text-muted-foreground">{emptyMessage}</p>
      </div>
    );
  }

  if (layout === "grid") {
    return (
      <div className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4", className)}>
        {files.map((file) => (
          <FileItemComponent
            key={file.id}
            file={file}
            onDownload={onDownload}
            onPreview={onPreview}
            onRemove={onRemove}
            onRetry={onRetry}
            showActions={showActions}
            removable={removable}
            downloadable={downloadable}
            previewable={previewable}
          />
        ))}
      </div>
    );
  }

  return (
    <div className={cn("space-y-2", className)} role="list" aria-label="Lista de arquivos">
      {files.map((file) => (
        <FileItemComponent
          key={file.id}
          file={file}
          onDownload={onDownload}
          onPreview={onPreview}
          onRemove={onRemove}
          onRetry={onRetry}
          showActions={showActions}
          removable={removable}
          downloadable={downloadable}
          previewable={previewable}
        />
      ))}
    </div>
  );
}

export interface FileUploadProps {
  onFilesChange?: (files: File[]) => void;
  accept?: string;
  maxFiles?: number;
  maxSize?: number;
  multiple?: boolean;
  disabled?: boolean;
  className?: string;
  dropzoneClassName?: string;
  showFileList?: boolean;
  files?: FileItem[];
  onRemove?: (file: FileItem) => void;
  onRetry?: (file: FileItem) => void;
}

export function FileUpload({
  onFilesChange,
  accept,
  maxFiles,
  maxSize = 10 * 1024 * 1024, // 10MB default
  multiple = true,
  disabled = false,
  className,
  dropzoneClassName,
  showFileList = true,
  files = [],
  onRemove,
  onRetry,
}: FileUploadProps) {
  const [isDragActive, setIsDragActive] = React.useState(false);
  const [fileItems, setFileItems] = React.useState<FileItem[]>(files);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const validateFile = (file: File): string | null => {
    if (maxSize && file.size > maxSize) {
      return `Arquivo "${file.name}" excede o tamanho máximo de ${formatFileSize(maxSize)}`;
    }
    if (accept) {
      const acceptedTypes = accept.split(",").map((t) => t.trim());
      const isAccepted = acceptedTypes.some((type) => {
        if (type.startsWith(".")) {
          return file.name.toLowerCase().endsWith(type.toLowerCase());
        }
        if (type.endsWith("/*")) {
          return file.type.startsWith(type.slice(0, -1));
        }
        return file.type === type;
      });
      if (!isAccepted) {
        return `Arquivo "${file.name}" não é um tipo permitido`;
      }
    }
    return null;
  };

  const handleFiles = (newFiles: FileList | File[]) => {
    const fileArray = Array.from(newFiles);
    const validFiles: File[] = [];
    const errors: string[] = [];

    for (const file of fileArray) {
      const error = validateFile(file);
      if (error) {
        errors.push(error);
      } else {
        validFiles.push(file);
      }
    }

    if (maxFiles && fileItems.length + validFiles.length > maxFiles) {
      errors.push(`Máximo de ${maxFiles} arquivos permitidos`);
      validFiles.splice(maxFiles - fileItems.length);
    }

    if (errors.length > 0) {
      // Could emit errors via a callback or toast
      console.warn("File validation errors:", errors);
    }

    const newFileItems: FileItem[] = validFiles.map((file) => ({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      name: file.name,
      size: file.size,
      type: file.type || getFileExtension(file.name),
      status: "pending" as const,
      progress: 0,
      error: undefined,
    }));

    setFileItems((prev) => [...prev, ...newFileItems]);
    onFilesChange?.([...fileItems.map((f) => new File([], f.name)), ...validFiles]);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
    e.target.value = "";
  };

  const handleRemove = (file: FileItem) => {
    setFileItems((prev) => prev.filter((f) => f.id !== file.id));
    onRemove?.(file);
  };

  const handleRetry = (file: FileItem) => {
    setFileItems((prev) =>
      prev.map((f) =>
        f.id === file.id ? { ...f, status: "pending" as const, progress: 0, error: undefined } : f,
      ),
    );
    onRetry?.(file);
  };

  return (
    <div className={cn("space-y-4", className)}>
      <div
        ref={inputRef}
        className={cn(
          "relative border-2 border-dashed rounded-lg p-8 text-center transition-colors",
          "border-border bg-background hover:border-primary/50",
          isDragActive && "border-primary bg-primary/5",
          disabled && "opacity-50 cursor-not-allowed",
          dropzoneClassName,
        )}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={disabled ? undefined : handleClick}
        role="button"
        tabIndex={disabled ? -1 : 0}
        onKeyDown={(e) => {
          if ((e.key === "Enter" || e.key === " ") && !disabled) {
            e.preventDefault();
            handleClick();
          }
        }}
        aria-label="Área de upload de arquivos"
      >
        <input
          type="file"
          ref={inputRef}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={handleInputChange}
          aria-hidden="true"
        />
        <div className="flex flex-col items-center gap-3">
          <Upload className="h-12 w-12 text-muted-foreground/50" />
          <div className="space-y-1">
            <p className="text-lg font-medium text-foreground">
              {isDragActive
                ? "Solte os arquivos aqui"
                : "Arraste e solte ou clique para selecionar"}
            </p>
            <p className="text-sm text-muted-foreground">
              {accept && `Tipos aceitos: ${accept}`}
              {maxSize && ` • Tamanho máximo: ${formatFileSize(maxSize)}`}
              {maxFiles && ` • Máximo ${maxFiles} arquivo${maxFiles > 1 ? "s" : ""}`}
            </p>
          </div>
        </div>
      </div>

      {showFileList && fileItems.length > 0 && (
        <FileList
          files={fileItems}
          onRemove={handleRemove}
          onRetry={handleRetry}
          onDownload={() => {}}
          removable
          downloadable={false}
          previewable={false}
          layout="list"
        />
      )}
    </div>
  );
}

export interface UploadProgressProps {
  file: FileItem;
  className?: string;
  showCancel?: boolean;
  onCancel?: () => void;
}

export function UploadProgress({
  file,
  className,
  showCancel = false,
  onCancel,
}: UploadProgressProps) {
  const isComplete = file.status === "completed";
  const isError = file.status === "error";

  return (
    <div
      className={cn(
        "flex items-center gap-3 p-3 bg-card border border-border rounded-lg",
        className,
      )}
    >
      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
        {isComplete ? (
          <Check className="h-5 w-5 text-success" />
        ) : isError ? (
          <AlertCircle className="h-5 w-5 text-destructive" />
        ) : (
          <Loader2 className="h-5 w-5 text-primary animate-spin" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <p className="font-medium truncate">{file.name}</p>
          <span className="text-sm text-muted-foreground">{formatFileSize(file.size)}</span>
        </div>

        <div className="mt-1 flex items-center gap-2">
          <Progress value={file.progress ?? (isComplete ? 100 : 0)} className="flex-1 h-1.5" />
          <span className="text-sm text-muted-foreground w-16 text-right">
            {file.progress ?? (isComplete ? 100 : 0)}%
          </span>
        </div>

        {isError && file.error && <p className="mt-1 text-sm text-destructive">{file.error}</p>}

        {showCancel && !isComplete && !isError && (
          <Button variant="ghost" size="sm" className="mt-2" onClick={onCancel}>
            <X className="h-3.5 w-3.5 mr-1" />
            Cancelar
          </Button>
        )}
      </div>
    </div>
  );
}
