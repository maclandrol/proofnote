const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Small date shown next to a "Fixed" label: the upload date of the revision that fixed it. */
export function FixedDate({ date }: { date?: string | null }) {
  const m = date?.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return null;
  return <time className="pa-fixed-date" dateTime={m[0]} title="Upload date of the revision that fixed it">{Number(m[3])} {months[Number(m[2]) - 1]} {m[1]}</time>;
}
