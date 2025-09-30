import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function BackBar({ label = "Back" }: { label?: string }) {
  const navigate = useNavigate();
  return (
    <div className="mb-4">
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="-ml-2">
        <ArrowLeft className="mr-1" /> {label}
      </Button>
    </div>
  );
}
