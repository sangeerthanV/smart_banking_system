import { Badge } from "@/components/ui/badge";

const StatusBadge = ({ status }) => {
  return (
    <Badge
      variant={status === "active" ? "default" : "secondary"}
      className={
        status === "active"
          ? "bg-success text-success-foreground hover:bg-success/90"
          : "bg-warning text-warning-foreground hover:bg-warning/90"
      }
    >
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
};

export default StatusBadge;
