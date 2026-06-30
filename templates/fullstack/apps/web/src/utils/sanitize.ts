import xss from "xss";

export function sanitizeInput(value: string): string {
  return xss(value);
}
