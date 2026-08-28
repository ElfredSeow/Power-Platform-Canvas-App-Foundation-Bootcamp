import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, ChevronDown } from "lucide-react";

const sampleData = [
  { id: "INV-001", vendor: "Office Supplies Co", date: "2024-01-15", amount: "$1,250.00", status: "Approved", raised: "2024-01-10", received: "2024-01-14" },
  { id: "INV-002", vendor: "Tech Solutions Ltd", date: "2024-01-18", amount: "$3,400.00", status: "Pending", raised: "2024-01-16", received: "-" },
  { id: "INV-003", vendor: "Cloud Services Inc", date: "2024-02-01", amount: "$890.50", status: "Approved", raised: "2024-01-28", received: "2024-01-31" },
  { id: "INV-004", vendor: "Office Supplies Co", date: "2024-02-05", amount: "$2,100.00", status: "Rejected", raised: "2024-02-01", received: "2024-02-04" },
  { id: "INV-005", vendor: "Marketing Agency", date: "2024-02-10", amount: "$5,600.00", status: "Pending", raised: "2024-02-08", received: "-" },
];

const columns = ["InvoiceId", "VendorName", "InvoiceDate", "Amount", "ApprovalStatus", "ApprovalRaisedDate", "ApprovalReceivedDate"];

const ViewInvoicesSim = () => {
  const { toast } = useToast();

  const showSimToast = () => {
    toast({ title: "Preview Only", description: "This is a simulation — filters and sorting are not functional." });
  };

  return (
    <div className="rounded-lg overflow-hidden border border-border bg-[#f5f5f5]">
      <div className="text-xs text-center py-1 bg-muted text-muted-foreground font-medium tracking-wide">
        Interactive Preview — click around to explore
      </div>

      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-[#F9536D]">
        <button onClick={showSimToast} className="text-white hover:opacity-80 cursor-pointer">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <span className="text-white font-bold text-lg">Invoice Data</span>
      </div>

      {/* Filters */}
      <div className="bg-white mx-4 mt-4 rounded-lg p-3 flex flex-wrap items-center gap-3">
        <span className="text-xs font-medium text-gray-600">Vendor Name</span>
        <button
          onClick={showSimToast}
          className="flex items-center gap-1 border border-gray-300 rounded px-3 py-1.5 text-sm bg-gray-50 cursor-pointer hover:border-gray-400"
        >
          All <ChevronDown className="h-3 w-3" />
        </button>

        <span className="text-xs font-medium text-gray-600">Invoice Date (From)</span>
        <input
          onClick={showSimToast}
          readOnly
          type="text"
          placeholder="mm/dd/yyyy"
          className="border border-gray-300 rounded px-3 py-1.5 text-sm bg-gray-50 w-28 cursor-pointer hover:border-gray-400"
        />

        <span className="text-xs font-medium text-gray-600">Invoice Date (To)</span>
        <input
          onClick={showSimToast}
          readOnly
          type="text"
          placeholder="mm/dd/yyyy"
          className="border border-gray-300 rounded px-3 py-1.5 text-sm bg-gray-50 w-28 cursor-pointer hover:border-gray-400"
        />

        <button
          onClick={showSimToast}
          className="px-3 py-1.5 bg-[#8B1A2B] text-white text-xs rounded cursor-pointer hover:opacity-90"
        >
          Refresh Date
        </button>
      </div>

      {/* Table */}
      <div className="mx-4 my-4 bg-white rounded-lg overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b bg-gray-50">
              {columns.map((col) => (
                <th
                  key={col}
                  onClick={showSimToast}
                  className="px-3 py-2 text-left font-semibold text-gray-600 cursor-pointer hover:bg-gray-100 whitespace-nowrap"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sampleData.map((row) => (
              <tr key={row.id} className="border-b hover:bg-gray-50 cursor-pointer" onClick={showSimToast}>
                <td className="px-3 py-2 whitespace-nowrap">{row.id}</td>
                <td className="px-3 py-2 whitespace-nowrap">{row.vendor}</td>
                <td className="px-3 py-2 whitespace-nowrap">{row.date}</td>
                <td className="px-3 py-2 whitespace-nowrap">{row.amount}</td>
                <td className="px-3 py-2 whitespace-nowrap">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                    row.status === "Approved" ? "bg-green-100 text-green-700" :
                    row.status === "Rejected" ? "bg-red-100 text-red-700" :
                    "bg-yellow-100 text-yellow-700"
                  }`}>
                    {row.status}
                  </span>
                </td>
                <td className="px-3 py-2 whitespace-nowrap">{row.raised}</td>
                <td className="px-3 py-2 whitespace-nowrap">{row.received}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewInvoicesSim;
