const dateFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export default function ProjectLastPushed({ timestamp }) {
  if (!timestamp) return null;
  const date = new Date(timestamp);
  if (!Number.isFinite(date.getTime())) return null;

  return (
    <span className="ui-label">
      Last pushed <time dateTime={timestamp}>{dateFormatter.format(date)}</time>
    </span>
  );
}
