import { AlertTriangle, RefreshCw } from "lucide-react";
import Button from "./Button";

const ApiError = ({
  title = "Something went wrong",
  message = "We couldn't load this data. Please try again.",
  onRetry,
}) => (
  <div
    role="alert"
    className="flex flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50/70 px-6 py-10 text-center"
  >
    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
      <AlertTriangle className="h-6 w-6" />
    </div>
    <h3 className="text-sm font-bold text-red-900">{title}</h3>
    <p className="mt-1 max-w-sm text-xs text-red-700">{message}</p>
    {onRetry && (
      <Button variant="secondary" onClick={onRetry} className="mt-4">
        <RefreshCw className="h-3.5 w-3.5" />
        Retry
      </Button>
    )}
  </div>
);

export default ApiError;
