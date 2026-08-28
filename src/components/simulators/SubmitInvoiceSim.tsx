import { useToast } from "@/hooks/use-toast";
import { ScanLine, ArrowLeft } from "lucide-react";

const SubmitInvoiceSim = () => {
  const { toast } = useToast();

  const showSimToast = () => {
    toast({ title: "Preview Only", description: "This is a simulation — inputs are not functional." });
  };

  return (
    <div className="rounded-lg overflow-hidden border border-border bg-[#f5f5f5]">
      <div className="text-xs text-center py-1 bg-muted text-muted-foreground font-medium tracking-wide">
        Interactive Preview — click around to explore
      </div>

      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-[#8B1A2B]">
        <button onClick={showSimToast} className="text-white hover:opacity-80 cursor-pointer">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <span className="text-white font-bold text-lg">Invoice Tracker</span>
      </div>

      {/* Body */}
      <div className="flex flex-col md:flex-row gap-4 p-4">
        {/* Left panel - Scanner */}
        <div className="flex-1 bg-gray-200 rounded-lg flex flex-col items-center justify-center min-h-[250px] gap-4 p-4">
          <ScanLine className="h-16 w-16 text-gray-400" />
          <p className="text-sm text-gray-500">Receipt Processor</p>
          <button
            onClick={showSimToast}
            className="px-4 py-2 bg-[#8B1A2B] text-white text-sm rounded cursor-pointer hover:opacity-90"
          >
            Scan receipt
          </button>
        </div>

        {/* Right panel - Form */}
        <div className="flex-1 bg-white rounded-lg p-4 space-y-4">
          {[
            { label: "InvoiceId", placeholder: "INV-001" },
            { label: "VendorName", placeholder: "Enter vendor name" },
            { label: "InvoiceDate", placeholder: "mm/dd/yyyy", type: "date" },
            { label: "Amount", placeholder: "0.00" },
          ].map((field) => (
            <div key={field.label}>
              <label className="text-xs font-medium text-gray-600 mb-1 block">{field.label}</label>
              <input
                onClick={showSimToast}
                readOnly
                placeholder={field.placeholder}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-gray-50 cursor-pointer hover:border-gray-400"
              />
            </div>
          ))}
          <button
            onClick={showSimToast}
            className="w-full py-2 bg-[#8B1A2B] text-white font-bold rounded cursor-pointer hover:opacity-90 text-sm"
          >
            HUAT AH 🎉
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubmitInvoiceSim;
