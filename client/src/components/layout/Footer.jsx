const Footer = () => (
  <footer className="border-t border-slate-200 bg-white px-6 py-3.5 text-xs text-slate-500">
    <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
      <p>&copy; {new Date().getFullYear()} GeM Guardian AI — SIH 2026 PS-26100</p>
      <p className="font-medium text-slate-400">v1.0.0</p>
    </div>
  </footer>
);

export default Footer;
