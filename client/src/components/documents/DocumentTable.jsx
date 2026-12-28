import { Link } from "react-router-dom";
import { Eye, FileText, Trash2 } from "lucide-react";
import DataTable from "../tables/DataTable";
import { formatBytes } from "./DocumentCard";

const DocumentTable = ({
  documents = [],
  loading = false,
  canDelete = false,
  onDelete,
}) => {
  const columns = [
    {
      key: "original_filename",
      label: "Filename",
      sortable: true,
      render: (row) => (
        <span className="inline-flex items-center gap-2 font-medium text-slate-900">
          <FileText className="h-4 w-4 text-blue-700" />
          {row.original_filename}
        </span>
      ),
    },
    {
      key: "file_type",
      label: "Type",
      sortable: true,
      render: (row) => (
        <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold uppercase text-blue-700">
          {row.file_type}
        </span>
      ),
    },
    {
      key: "file_size",
      label: "Size",
      sortable: true,
      render: (row) => formatBytes(row.file_size),
    },
    {
      key: "tender_id",
      label: "Tender",
      sortable: true,
      render: (row) => `#${row.tender_id}`,
    },
    {
      key: "created_at",
      label: "Uploaded",
      sortable: true,
      render: (row) =>
        row.created_at
          ? new Date(row.created_at).toLocaleDateString("en-IN")
          : "—",
    },
    {
      key: "actions",
      label: "Actions",
      render: (row) => (
        <div className="flex items-center gap-1">
          <Link
            to={`/documents/${row.id}`}
            title="View details"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-blue-50 hover:text-blue-700"
          >
            <Eye className="h-4 w-4" />
          </Link>
          {canDelete && (
            <button
              type="button"
              onClick={() => onDelete?.(row)}
              title="Delete document"
              className="rounded-lg p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={documents}
      loading={loading}
      emptyTitle="No documents found"
      emptyDescription="Enter a Tender ID above or upload a new document."
    />
  );
};

export default DocumentTable;
