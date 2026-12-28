import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { ArrowLeft, Upload } from "lucide-react";
import { uploadDocumentAPI } from "../../services/document.api";
import Card from "../../components/common/Card";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

const UploadDocument = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [tenderId, setTenderId] = useState("");
  const [file, setFile] = useState(null);

  const uploadMutation = useMutation({
    mutationFn: uploadDocumentAPI,
    onSuccess: (created) => {
      queryClient.invalidateQueries({ queryKey: ["documents"] });
      toast.success("Document uploaded and text extracted");
      navigate(created?.id ? `/documents/${created.id}` : "/documents");
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Upload failed");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!tenderId || !file) {
      toast.error("Please enter a Tender ID and select a file.");
      return;
    }
    uploadMutation.mutate({ file, tenderId });
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Link
        to="/documents"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-700"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Documents
      </Link>
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Upload Document</h1>
        <p className="mt-1 text-sm text-slate-500">
          Supported formats: PDF, DOC, DOCX (max 20 MB). Text is extracted automatically.
        </p>
      </div>
      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Tender ID"
            type="number"
            min="1"
            placeholder="1"
            value={tenderId}
            onChange={(e) => setTenderId(e.target.value)}
          />
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700">
              Document File
            </label>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700"
            />
          </div>
          <div className="flex justify-end pt-2">
            <Button type="submit" loading={uploadMutation.isPending}>
              <Upload className="h-4 w-4" />
              Upload Document
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default UploadDocument;
