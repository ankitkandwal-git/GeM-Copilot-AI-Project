const Card = ({ children, className = "" }) => (
  <div
    className={`rounded-xl border border-slate-200 bg-white p-6 shadow-sm ${className}`}
  >
    {children}
  </div>
);

export default Card;
