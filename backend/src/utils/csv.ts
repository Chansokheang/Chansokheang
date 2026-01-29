import { parse } from "csv-parse/sync";
import { stringify } from "csv-stringify/sync";

export const parseCsv = <T>(data: string): T[] => {
  return parse(data, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  }) as T[];
};

export const toCsv = (records: Record<string, unknown>[]) => {
  return stringify(records, {
    header: true,
  });
};
