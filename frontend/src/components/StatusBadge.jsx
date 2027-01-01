const statuses = {
  pending: { label: "Requested", color: "#92400e" },
  confirmed: { label: "Scheduled", color: "#1d4ed8" },
  in_progress: { label: "Started", color: "#7e22ce" },
  rejected: { label: "Rejected", color: "#b91c1c" },
  withdrawn: { label: "Withdrawn", color: "#4b5563" },
  cancelled: { label: "Cancelled", color: "#b91c1c" },
  completed: { label: "Completed", color: "#15803d" },
  active: { label: "Active", color: "#15803d" },
  inactive: { label: "Inactive", color: "#4b5563" },
  archived: { label: "Archived", color: "#4b5563" }
};

export function StatusBadge({ status }) {
  const badge = statuses[status];

  return (
    <span style={{ color: badge.color }}>
      {badge.label}
    </span>
  );
}