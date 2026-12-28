import { FileText, FileSpreadsheet, Image, Archive, File } from "lucide-react";

const getFileIcon = (type) => {
  const t = String(type || "").toLowerCase();
  if (t === "pdf" || t === "doc" || t === "docx") return FileText;
  if (t === "xls" || t === "xlsx") return FileSpreadsheet;
  if (t === "png" || t === "jpg" || t === "jpeg") return Image;
  if (t === "zip") return Archive;
  return File;
};

export const formatBytes = (bytes) => {
  const b = Number(bytes || 0);
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / (1024 * 1024)).toFixed(2)} MB`;
};

const DocumentCard = ({ doc }) => {
  const Icon = getFileIcon(doc.file_type);
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-slate-900">
          {doc.original_filename}
        </p>
        <p className="mt-0.5 text-xs text-slate-500">
          {String(doc.file_type || "").toUpperCase()} • {formatBytes(doc.file_size)}
        </p>
      </div>
    </div>
  );
};

export default DocumentCard;
