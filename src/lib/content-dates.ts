// Frontmatter stores calendar dates. Keep the day stable in every build timezone.
function calendarDate(value: unknown, field: string, filename: string) {
  const text = value instanceof Date ? value.toISOString().slice(0, 10) : value;
  const parts = typeof text === "string"
    ? /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(text)
    : null;
  if (!parts) {
    throw new Error(`${filename} needs a valid ${field} in YYYY-MM-DD format.`);
  }

  const [, year, month, day] = parts;
  const iso = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  const date = new Date(iso);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== iso) {
    throw new Error(`${filename} has an invalid ${field}.`);
  }
  return iso;
}

export function contentDates(
  data: { date?: unknown; updated?: unknown },
  filename: string,
) {
  const date = calendarDate(data.date, "date", filename);
  const updated = data.updated === undefined
    ? undefined
    : calendarDate(data.updated, "updated", filename);
  if (updated && updated < date) {
    throw new Error(`${filename} was updated before it was published.`);
  }
  return { date, publishedAt: new Date(date), updated };
}
