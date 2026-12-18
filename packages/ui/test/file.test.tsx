import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import React from "react";

import {
  FileTypeIcon,
  formatFileSize,
  getFileExtension,
  getFileCategory,
  FileItemComponent,
  FileList,
  FileUpload,
  UploadProgress,
  type FileItem,
} from "../src/components/ui/file";

// ============================================================
// FileTypeIcon
// ============================================================

describe("FileTypeIcon", () => {
  it("renders default FileText icon for unknown type", () => {
    render(<FileTypeIcon type="application/unknown" />);
    expect(screen.getByRole("img", { hidden: true })).toBeInTheDocument();
  });

  it("renders FileImage for image types", () => {
    render(<FileTypeIcon type="image/png" />);
    expect(screen.getByRole("img", { hidden: true })).toBeInTheDocument();
  });

  it("renders FileVideo for video types", () => {
    render(<FileTypeIcon type="video/mp4" />);
    expect(screen.getByRole("img", { hidden: true })).toBeInTheDocument();
  });

  it("renders FileAudio for audio types", () => {
    render(<FileTypeIcon type="audio/mpeg" />);
    expect(screen.getByRole("img", { hidden: true })).toBeInTheDocument();
  });

  it("renders FileArchive for zip types", () => {
    render(<FileTypeIcon type="application/zip" />);
    expect(screen.getByRole("img", { hidden: true })).toBeInTheDocument();
  });

  it("renders FileCode for javascript/typescript types", () => {
    render(<FileTypeIcon type="application/javascript" />);
    expect(screen.getByRole("img", { hidden: true })).toBeInTheDocument();
  });

  it("renders FileSpreadsheet for excel/csv types", () => {
    render(<FileTypeIcon type="application/vnd.ms-excel" />);
    expect(screen.getByRole("img", { hidden: true })).toBeInTheDocument();
  });

  it("renders FilePdf for pdf types", () => {
    render(<FileTypeIcon type="application/pdf" />);
    expect(screen.getByRole("img", { hidden: true })).toBeInTheDocument();
  });

  it("renders FileText for text types", () => {
    render(<FileTypeIcon type="text/plain" />);
    expect(screen.getByRole("img", { hidden: true })).toBeInTheDocument();
  });

  it("applies custom className", () => {
    render(<FileTypeIcon type="text/plain" className="custom-icon" />);
    const icon = screen.getByRole("img", { hidden: true });
    expect(icon).toHaveClass("custom-icon");
  });
});

// ============================================================
// Utility functions
// ============================================================

describe("formatFileSize", () => {
  it("formats bytes", () => {
    expect(formatFileSize(0)).toBe("0 B");
    expect(formatFileSize(1024)).toBe("1 KB");
    expect(formatFileSize(1024 * 1024)).toBe("1 MB");
    expect(formatFileSize(1024 * 1024 * 1024)).toBe("1 GB");
    expect(formatFileSize(1536)).toBe("1.5 KB");
  });
});

describe("getFileExtension", () => {
  it("extracts extension from filename", () => {
    expect(getFileExtension("document.pdf")).toBe("pdf");
    expect(getFileExtension("image.png")).toBe("png");
    expect(getFileExtension("archive.tar.gz")).toBe("gz");
    expect(getFileExtension("noextension")).toBe("");
  });
});

describe("getFileCategory", () => {
  it("categorizes images", () => {
    expect(getFileCategory("image/png")).toBe("Imagem");
  });

  it("categorizes videos", () => {
    expect(getFileCategory("video/mp4")).toBe("Vídeo");
  });

  it("categorizes audio", () => {
    expect(getFileCategory("audio/mpeg")).toBe("Áudio");
  });

  it("categorizes PDFs", () => {
    expect(getFileCategory("application/pdf")).toBe("PDF");
  });

  it("categorizes spreadsheets", () => {
    expect(getFileCategory("application/vnd.ms-excel")).toBe("Planilha");
  });

  it("categorizes presentations", () => {
    expect(getFileCategory("application/vnd.ms-powerpoint")).toBe("Apresentação");
  });

  it("categorizes archives", () => {
    expect(getFileCategory("application/zip")).toBe("Arquivo");
  });

  it("categorizes text files", () => {
    expect(getFileCategory("text/plain")).toBe("Texto");
  });

  it("categorizes code files", () => {
    expect(getFileCategory("application/javascript")).toBe("Código");
  });

  it("returns Documento for unknown types", () => {
    expect(getFileCategory("application/unknown")).toBe("Documento");
  });
});

// ============================================================
// FileItemComponent
// ============================================================

const mockFile: FileItem = {
  id: "1",
  name: "documento.pdf",
  size: 1024 * 1024,
  type: "application/pdf",
  status: "completed",
  error: undefined,
};

describe("FileItemComponent", () => {
  const onDownload = vi.fn();
  const onPreview = vi.fn();
  const onRemove = vi.fn();
  const onRetry = vi.fn();

  it("renders file name and size", () => {
    render(
      <FileItemComponent
        file={mockFile}
        onDownload={onDownload}
        onPreview={onPreview}
        onRemove={onRemove}
        onRetry={onRetry}
      />,
    );
    expect(screen.getByText("documento.pdf")).toBeInTheDocument();
    expect(screen.getByText("1 MB")).toBeInTheDocument();
  });

  it("renders FileTypeIcon", () => {
    render(
      <FileItemComponent
        file={mockFile}
        onDownload={onDownload}
        onPreview={onPreview}
        onRemove={onRemove}
        onRetry={onRetry}
      />,
    );
    expect(screen.getByRole("img", { hidden: true })).toBeInTheDocument();
  });

  it("calls onDownload when download is clicked", () => {
    render(
      <FileItemComponent
        file={{ ...mockFile, url: "https://example.com/file.pdf" }}
        onDownload={onDownload}
        onPreview={onPreview}
        onRemove={onRemove}
        onRetry={onRetry}
        downloadable
      />,
    );
    // Open dropdown menu to access download
    fireEvent.click(screen.getByLabelText("Mais opções"));
    fireEvent.click(screen.getByText("Baixar"));
    expect(onDownload).toHaveBeenCalledWith(mockFile);
  });

  it("calls onPreview when preview is clicked", () => {
    const imageFile: FileItem = { ...mockFile, type: "image/png", url: "https://example.com/img.png" };
    render(
      <FileItemComponent
        file={imageFile}
        onDownload={onDownload}
        onPreview={onPreview}
        onRemove={onRemove}
        onRetry={onRetry}
        previewable
      />,
    );
    fireEvent.click(screen.getByLabelText("Mais opções"));
    fireEvent.click(screen.getByText("Visualizar"));
    expect(onPreview).toHaveBeenCalledWith(imageFile);
  });

  it("calls onRemove when remove is clicked", () => {
    render(
      <FileItemComponent
        file={mockFile}
        onDownload={onDownload}
        onPreview={onPreview}
        onRemove={onRemove}
        onRetry={onRetry}
        removable
      />,
    );
    fireEvent.click(screen.getByLabelText("Mais opções"));
    fireEvent.click(screen.getByText("Remover"));
    expect(onRemove).toHaveBeenCalledWith(mockFile);
  });

  it("shows error badge when status is error", () => {
    const errorFile: FileItem = {
      ...mockFile,
      status: "error",
      error: "Falha no upload",
    };
    render(
      <FileItemComponent
        file={errorFile}
        onDownload={onDownload}
        onPreview={onPreview}
        onRemove={onRemove}
        onRetry={onRetry}
      />,
    );
    expect(screen.getByText("Erro")).toBeInTheDocument();
    expect(screen.getByText("Falha no upload")).toBeInTheDocument();
  });

  it("shows uploading badge when status is uploading", () => {
    const uploadingFile: FileItem = { ...mockFile, status: "uploading", progress: 50 };
    render(
      <FileItemComponent
        file={uploadingFile}
        onDownload={onDownload}
        onPreview={onPreview}
        onRemove={onRemove}
        onRetry={onRetry}
      />,
    );
    expect(screen.getByText("Enviando")).toBeInTheDocument();
  });

  it("shows pending badge when status is pending", () => {
    const pendingFile: FileItem = { ...mockFile, status: "pending" };
    render(
      <FileItemComponent
        file={pendingFile}
        onDownload={onDownload}
        onPreview={onPreview}
        onRemove={onRemove}
        onRetry={onRetry}
      />,
    );
    expect(screen.getByText("Pendente")).toBeInTheDocument();
  });

  it("hides actions when showActions is false", () => {
    render(
      <FileItemComponent
        file={mockFile}
        onDownload={onDownload}
        onPreview={onPreview}
        onRemove={onRemove}
        onRetry={onRetry}
        showActions={false}
      />,
    );
    expect(screen.queryByLabelText("Mais opções")).not.toBeInTheDocument();
  });

  it("calls onRetry when retry button is clicked for error files", () => {
    const errorFile: FileItem = { ...mockFile, status: "error", error: "Falha" };
    render(
      <FileItemComponent
        file={errorFile}
        onDownload={onDownload}
        onPreview={onPreview}
        onRemove={onRemove}
        onRetry={onRetry}
      />,
    );
    fireEvent.click(screen.getByText("Tentar novamente"));
    expect(onRetry).toHaveBeenCalledWith(errorFile);
  });

  it("does not show retry button for non-error files", () => {
    render(
      <FileItemComponent
        file={mockFile}
        onDownload={onDownload}
        onPreview={onPreview}
        onRemove={onRemove}
        onRetry={onRetry}
      />,
    );
    expect(screen.queryByText("Tentar novamente")).not.toBeInTheDocument();
  });
});

// ============================================================
// FileList
// ============================================================

describe("FileList", () => {
  const files: FileItem[] = [
    { id: "1", name: "doc1.pdf", size: 1024, type: "application/pdf", status: "completed", error: undefined },
    { id: "2", name: "doc2.pdf", size: 2048, type: "application/pdf", status: "completed", error: undefined },
  ];

  const onDownload = vi.fn();
  const onPreview = vi.fn();
  const onRemove = vi.fn();
  const onRetry = vi.fn();

  it("renders all files", () => {
    render(
      <FileList
        files={files}
        onDownload={onDownload}
        onPreview={onPreview}
        onRemove={onRemove}
        onRetry={onRetry}
      />,
    );
    expect(screen.getByText("doc1.pdf")).toBeInTheDocument();
    expect(screen.getByText("doc2.pdf")).toBeInTheDocument();
  });

  it("shows empty message when no files", () => {
    render(
      <FileList files={[]} emptyMessage="Nenhum arquivo anexado" />,
    );
    expect(screen.getByText("Nenhum arquivo anexado")).toBeInTheDocument();
  });

  it("renders grid layout", () => {
    render(
      <FileList files={files} layout="grid" />,
    );
    expect(screen.getByText("doc1.pdf")).toBeInTheDocument();
    expect(screen.getByText("doc2.pdf")).toBeInTheDocument();
  });

  it("has role=list for list layout", () => {
    render(<FileList files={files} layout="list" />);
    expect(screen.getByRole("list", { name: "Lista de arquivos" })).toBeInTheDocument();
  });

  it("has role=listitem for each file", () => {
    render(<FileList files={files} layout="list" />);
    expect(screen.getAllByRole("listitem").length).toBe(files.length);
  });
});

// ============================================================
// FileUpload
// ============================================================

describe("FileUpload", () => {
  const onFilesChange = vi.fn();
  const onRemove = vi.fn();
  const onRetry = vi.fn();

  it("renders dropzone with upload instructions", () => {
    render(<FileUpload onFilesChange={onFilesChange} />);
    expect(screen.getByText("Arraste e solte ou clique para selecionar")).toBeInTheDocument();
  });

  it("shows accepted types when accept prop is provided", () => {
    render(<FileUpload onFilesChange={onFilesChange} accept=".pdf,.doc" />);
    expect(screen.getByText("Tipos aceitos: .pdf,.doc")).toBeInTheDocument();
  });

  it("shows max size when maxSize prop is provided", () => {
    render(<FileUpload onFilesChange={onFilesChange} maxSize={1024 * 1024} />);
    expect(screen.getByText("Tamanho máximo: 1 MB")).toBeInTheDocument();
  });

  it("shows max files when maxFiles prop is provided", () => {
    render(<FileUpload onFilesChange={onFilesChange} maxFiles={5} />);
    expect(screen.getByText("Máximo 5 arquivos")).toBeInTheDocument();
  });

  it("calls onFilesChange when files are selected", () => {
    render(<FileUpload onFilesChange={onFilesChange} />);
    const input = screen.getByRole("button", { name: "Área de upload de arquivos" });
    // Simulate file input change
    const file = new File(["content"], "test.pdf", { type: "application/pdf" });
    // We need to access the hidden input
    const fileInput = screen.getByRole("input", { hidden: true });
    fireEvent.change(fileInput, { target: { files: [file] } });
    expect(onFilesChange).toHaveBeenCalled();
  });

  it("is disabled when disabled prop is true", () => {
    render(<FileUpload onFilesChange={onFilesChange} disabled />);
    expect(screen.getByRole("button", { name: "Área de upload de arquivos" })).toBeDisabled();
  });

  it("shows file list when showFileList is true", () => {
    const files: FileItem[] = [
      { id: "1", name: "test.pdf", size: 1024, type: "application/pdf", status: "completed", error: undefined },
    ];
    render(
      <FileUpload
        onFilesChange={onFilesChange}
        files={files}
        showFileList
        onRemove={onRemove}
        onRetry={onRetry}
      />,
    );
    expect(screen.getByText("test.pdf")).toBeInTheDocument();
  });

  it("hides file list when showFileList is false", () => {
    const files: FileItem[] = [
      { id: "1", name: "test.pdf", size: 1024, type: "application/pdf", status: "completed", error: undefined },
    ];
    render(
      <FileUpload
        onFilesChange={onFilesChange}
        files={files}
        showFileList={false}
      />,
    );
    expect(screen.queryByText("test.pdf")).not.toBeInTheDocument();
  });
});

// ============================================================
// UploadProgress
// ============================================================

describe("UploadProgress", () => {
  it("renders progress with file name and size", () => {
    const file: FileItem = {
      id: "1",
      name: "upload.pdf",
      size: 1024 * 500,
      type: "application/pdf",
      status: "uploading",
      progress: 50,
      error: undefined,
    };
    render(<UploadProgress file={file} />);
    expect(screen.getByText("upload.pdf")).toBeInTheDocument();
    expect(screen.getByText("50%")).toBeInTheDocument();
  });

  it("shows check icon when completed", () => {
    const file: FileItem = {
      id: "1",
      name: "upload.pdf",
      size: 1024,
      type: "application/pdf",
      status: "completed",
      progress: 100,
      error: undefined,
    };
    render(<UploadProgress file={file} />);
    expect(screen.getByRole("img", { hidden: true })).toBeInTheDocument();
  });

  it("shows error icon when status is error", () => {
    const file: FileItem = {
      id: "1",
      name: "upload.pdf",
      size: 1024,
      type: "application/pdf",
      status: "error",
      progress: 0,
      error: "Falha no upload",
    };
    render(<UploadProgress file={file} />);
    expect(screen.getByText("Falha no upload")).toBeInTheDocument();
  });

  it("shows cancel button when showCancel is true and not complete/error", () => {
    const file: FileItem = {
      id: "1",
      name: "upload.pdf",
      size: 1024,
      type: "application/pdf",
      status: "uploading",
      progress: 50,
      error: undefined,
    };
    const onCancel = vi.fn();
    render(<UploadProgress file={file} showCancel onCancel={onCancel} />);
    fireEvent.click(screen.getByText("Cancelar"));
    expect(onCancel).toHaveBeenCalled();
  });

  it("hides cancel button when complete", () => {
    const file: FileItem = {
      id: "1",
      name: "upload.pdf",
      size: 1024,
      type: "application/pdf",
      status: "completed",
      progress: 100,
      error: undefined,
    };
    render(<UploadProgress file={file} showCancel />);
    expect(screen.queryByText("Cancelar")).not.toBeInTheDocument();
  });
});
