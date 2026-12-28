import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { getDocumentByIdAPI, getDocumentTextAPI } from "../../services/document.api";
import DocumentCard from "../../components/documents/DocumentCard";
import FilePreview from "../../components/documents/FilePreview";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import Button from "../../components/common/Button";

const DocumentDetails = () => {
  const { id } = useParams();

  const { data: doc, isLoading, isError } = useQuery({
    queryKey: ["document", String(id)],
    queryFn: () => getDocumentByIdAPI(id),
    enabled: Boolean(id),
  });

  const { data: textData } = useQuery({
    queryKey: ["document-text", String(id)],
    queryFn: () => getDocumentTextAPI(id),
    enabled: Boolean(id && doc),
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader className="h-8 w-8" />
      </div>
    );
  }

  if (isError || !doc) {
    return (
      <EmptyState
        title="Document not found"
        description="The requested document does not exist or has been deleted."
        action={
          <Link to="/documents">
            <Button>Back to Documents</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-5">
      <Link
        to="/documents"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-700"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Documents
      </Link>

      <DocumentCard doc={doc} />
      <FilePreview doc={doc} extractedText={textData?.extracted_text} />
    </div>
  );
};

export default DocumentDetails;
