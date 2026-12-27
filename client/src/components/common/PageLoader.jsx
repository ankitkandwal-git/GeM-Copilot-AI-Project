import Loader from "./Loader";

const PageLoader = ({ message = "Loading GeM Guardian AI..." }) => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-slate-50">
    <Loader className="h-9 w-9" />
    <p className="text-sm font-medium text-slate-600">{message}</p>
  </div>
);

export default PageLoader;
