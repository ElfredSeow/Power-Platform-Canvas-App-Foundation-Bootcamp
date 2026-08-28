import { useToast } from "@/hooks/use-toast";
import { FileText, DollarSign } from "lucide-react";

const HomeScreenSim = () => {
  const { toast } = useToast();

  const showSimToast = () => {
    toast({ title: "Preview Only", description: "This is a simulation — no navigation available." });
  };

  return (
    <div className="rounded-lg overflow-hidden border border-border bg-[#f5f5f5]">
      <div className="text-xs text-center py-1 bg-muted text-muted-foreground font-medium tracking-wide">
        Interactive Preview — click around to explore
      </div>

      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-[#8B1A2B]">
        <div className="w-10 h-10 rounded bg-white/20 flex items-center justify-center">
          <FileText className="h-5 w-5 text-white" />
        </div>
        <span className="text-white font-bold text-lg">Invoice Tracker</span>
      </div>

      {/* Cards */}
      <div className="p-8 flex gap-6 justify-center flex-wrap">
        <div
          onClick={showSimToast}
          className="w-56 bg-white rounded-xl border-2 border-[#FFBF00] p-6 flex flex-col items-center gap-3 cursor-pointer hover:shadow-lg transition-shadow"
        >
          <div className="w-14 h-14 rounded-full bg-[#00126B]/10 flex items-center justify-center">
            <FileText className="h-7 w-7 text-[#00126B]" />
          </div>
          <span className="font-bold text-sm text-[#00126B]">Submit Invoice</span>
          <p className="text-xs text-center text-gray-500">Submit a new invoice for processing and approval</p>
        </div>

        <div
          onClick={showSimToast}
          className="w-56 bg-white rounded-xl border-2 border-[#FFBF00] p-6 flex flex-col items-center gap-3 cursor-pointer hover:shadow-lg transition-shadow"
        >
          <div className="w-14 h-14 rounded-full bg-[#00126B]/10 flex items-center justify-center">
            <DollarSign className="h-7 w-7 text-[#00126B]" />
          </div>
          <span className="font-bold text-sm text-[#00126B]">View Invoices</span>
          <p className="text-xs text-center text-gray-500">View and track all submitted invoices and their status</p>
        </div>
      </div>
    </div>
  );
};

export default HomeScreenSim;
