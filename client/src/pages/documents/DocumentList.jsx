import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Upload } from "lucide-react";
import {
  deleteDocumentAPI,
  getDocumentsByTenderAPI,
  uploadDocumentAPI,
} from "../../services/document.api";
import DocumentFilters from "../../components/documents/DocumentFilters";
import DocumentTable from "../../components/documents/DocumentTable";
import UploadModal from "../../components/documents/UploadModal";
import Modal from "../../components/common/Modal";
import Button from "../../components/common/Button";
import ApiError from "../../components/common/ApiError";

const DocumentList = () => {
  const user = useSelector((state) => state.auth.user);
  const canManage = ["Admin", "Procurement Officer"].includes(user?.role_name);
  const queryClient = useQueryClient();

  const [tenderId, setTenderId] = useState("1");
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  const {
    data: documents = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["documents", tenderId],
    queryFn: () => getDocumentsByTenderAPI(tenderId),
    enabled: Boolean(tenderId && Number(tenderId) > 0),
  });

  const uploadMutation = useMutation({
    mutationFn: uploadDocumentAPI,
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({ queryKey: ["documents", String(vars.tenderId)] });
      toast.success("Document uploaded successfully");
      setUploadOpen(false);
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Upload failed");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteDocumentAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documents"] });
      toast.success("Document deleted");
      setToDelete(null);
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Delete failed");
    },
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return documents.filter((d) => {
      const matchesSearch =
        !q || d.original_filename?.toLowerCase().includes(q);
      const matchesType =
        typeFilter === "ALL" || d.file_type?.toLowerCase() === typeFilter;
      return matchesSearch && matchesType;
    });
  }, [documents, search, typeFilter]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Documents</h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Upload, inspect extracted text, and manage tender documents
          </p>
        </div>
        {canManage && (
          <div className="flex gap-2">
            <Button onClick={() => setUploadOpen(true)}>
              <Upload className="h-4 w-4" />
              Upload Document
            </Button>
            <Link to="/documents/upload">
              <Button variant="secondary">Full Upload Page</Button>
            </Link>
          </div>
        )}
      </div>

      <DocumentFilters
        tenderId={tenderId}
        onTenderIdChange={setTenderId}
        search={search}
        onSearchChange={setSearch}
        typeFilter={typeFilter}
        onTypeChange={setTypeFilter}
      />

      {isError ? (
        <ApiError
          title="Unable to load documents"
          message="Make sure the Tender ID exists and the backend is running."
          onRetry={refetch}
        />
      ) : (
        <DocumentTable
          documents={filtered}
          loading={isLoading}
          canDelete={canManage}
          onDelete={setToDelete}
        />
      )}

      <UploadModal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        loading={uploadMutation.isPending}
        onUpload={(payload) => uploadMutation.mutate(payload)}
      />

      <Modal
        open={Boolean(toDelete)}
        title="Delete Document?"
        description={`Soft-delete "${toDelete?.original_filename}"?`}
        onClose={() => setToDelete(null)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setToDelete(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              loading={deleteMutation.isPending}
              onClick={() => deleteMutation.mutate(toDelete.id)}
            >
              Delete
            </Button>
          </>
        }
      />
    </div>
  );
};

export default DocumentList;
