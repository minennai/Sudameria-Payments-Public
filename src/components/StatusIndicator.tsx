import { STATUSES, type BatchStatus } from "@/lib/paymentData";

interface StatusIndicatorProps {
  currentStatus: BatchStatus;
}

export function StatusIndicator({ currentStatus }: StatusIndicatorProps) {
  const currentIndex = STATUSES.findIndex((s) => s.key === currentStatus);

  return (
    <div className="flex items-center gap-1.5">
      {STATUSES.map((status, i) => (
        <div
          key={status.key}
          className={`h-1.5 rounded-full transition-all ${
            i <= currentIndex
              ? i === currentIndex
                ? "w-4"
                : "w-1.5"
              : "w-1.5 bg-border"
          }`}
          style={i <= currentIndex ? { backgroundColor: status.color } : undefined}
          title={status.label}
        />
      ))}
    </div>
  );
}
