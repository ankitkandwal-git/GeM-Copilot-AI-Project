import Card from "../common/Card";

const FilePreview = ({ doc, extractedText }) => (
  <Card>
    <h2 className="text-sm font-bold text-slate-900">
      Extracted Text Preview ({doc?.original_filename})
    </h2>
    <div className="mt-3 max-h-[420px] overflow-auto rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-700 whitespace-pre-wrap">
      {extractedText || "No extracted text available for this document."}
    </div>
  </Card>
);

export default FilePreview;
