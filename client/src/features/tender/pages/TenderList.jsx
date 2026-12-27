import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { PlusCircle } from "lucide-react";
import { useTenders } from "../hooks/useTender";
import { useDeleteTender } from "../hooks/useDeleteTender";
import TenderSearch from "../components/TenderSearch";
import TenderFilters from "../components/TenderFilters";
import TenderTable from "../components/TenderTable";
import DeleteTenderModal from "../components/DeleteTenderModal";
import Button from "../../../components/common/Button";
import EmptyState from "../../../components/common/EmptyState";
import Loader from "../../../components/common/Loader";

const PAGE_SIZE = 8;

const TenderList = () => {
  const user = useSelector((state) => state.auth.user);
  const canCreate = ["Admin", "Procurement Officer"].includes(user?.role_name);
  const canManage = user?.role_name === "Admin";

  const { data: tenders = [], isLoading, isError } = useTenders();
  const deleteMutation = useDeleteTender();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [departmentFilter, setDepartmentFilter] = useState("ALL");
  const [page, setPage] = useState(1);
  const [selectedToDelete, setSelectedToDelete] = useState(null);

  const departments = useMemo(
    () => [...new Set(tenders.map((t) => t.department).filter(Boolean))],
    [tenders]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tenders.filter((t) => {
      const matchesSearch =
        !q ||
        t.title?.toLowerCase().includes(q) ||
        t.tender_number?.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === "ALL" || t.status === statusFilter;
      const matchesDept =
        departmentFilter === "ALL" || t.department === departmentFilter;
      return matchesSearch && matchesStatus && matchesDept;
    });
  }, [tenders, search, statusFilter, departmentFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const handleConfirmDelete = async () => {
    if (!selectedToDelete) return;
    await deleteMutation.mutateAsync(selectedToDelete.id);
    setSelectedToDelete(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tenders</h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Browse, filter, and manage GeM procurement tenders
          </p>
        </div>
        {canCreate && (
          <Link to="/tenders/new">
            <Button>
              <PlusCircle className="h-4 w-4" />
              Create Tender
            </Button>
          </Link>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <TenderSearch
          value={search}
          onChange={(val) => {
            setSearch(val);
            setPage(1);
          }}
        />
        <TenderFilters
          statusFilter={statusFilter}
          onStatusChange={(val) => {
            setStatusFilter(val);
            setPage(1);
          }}
          departmentFilter={departmentFilter}
          onDepartmentChange={(val) => {
            setDepartmentFilter(val);
            setPage(1);
          }}
          departments={departments}
        />
      </div>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <Loader className="h-8 w-8" />
        </div>
      ) : isError ? (
        <EmptyState
          title="Failed to load tenders"
          description="Please check your backend connection and try again."
        />
      ) : !filtered.length ? (
        <EmptyState
          title="No tenders found"
          description="Try adjusting your search or create a new tender."
        />
      ) : (
        <>
          <TenderTable
            tenders={paginated}
            canManage={canManage}
            onDelete={setSelectedToDelete}
          />
          {totalPages > 1 && (
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>
                Page {currentPage} of {totalPages} ({filtered.length} tenders)
              </span>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  disabled={currentPage <= 1}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Previous
                </Button>
                <Button
                  variant="secondary"
                  disabled={currentPage >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </>
      )}

      <DeleteTenderModal
        tender={selectedToDelete}
        loading={deleteMutation.isPending}
        onCancel={() => setSelectedToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default TenderList;
