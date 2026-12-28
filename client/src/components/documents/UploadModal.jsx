import { useState } from "react";
import Modal from "../common/Modal";
import Button from "../common/Button";
import Input from "../common/Input";

const UploadModal = ({ open, onClose, onUpload, loading }) => {
  const [tenderId, setTenderId] = useState("");
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file || !tenderId) return;
    onUpload({ file, tenderId });
  };

  return (
    <Modal
      open={open}
      title="Upload Document"
      description="Supported formats: PDF, DOC, DOCX (max 20 MB)"
      onClose={onClose}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            loading={loading}
            disabled={!file || !tenderId}
          >
            Upload
          </Button>
        </>
      }
    >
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
            Select File
          </label>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700"
          />
        </div>
      </form>
    </Modal>
  );
};

export default UploadModal;
