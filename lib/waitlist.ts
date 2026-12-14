// Field rules shared by the form (browser) and the API route (server).
export const ROLES = ["Teacher", "Principal", "Admin/Coordinator", "Other"];
export const BOARDS = ["CBSE", "ICSE", "State board", "Other"];

export const FIELDS = ["name", "email", "phone", "school", "role", "board", "city"] as const;
export type Field = (typeof FIELDS)[number];

/** The API wants exactly 10 digits, so accept the usual ways of typing an Indian number. */
export function tenDigits(v: string): string {
  return v.replace(/[\s()-]/g, "").replace(/^(\+91|91(?=\d{10}$)|0(?=\d{10}$))/, "");
}

export function check(k: Field, v: string): string {
  v = v.trim();
  switch (k) {
    case "name": return v.length < 2 || v.length > 80 ? "Please enter your full name." : "";
    case "email": return v.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "That email doesn't look right." : "";
    case "phone": return /^\d{10}$/.test(tenDigits(v)) ? "" : "Enter a 10-digit mobile number.";
    case "school": return v.length < 2 || v.length > 120 ? "Tell us which school you're from." : "";
    case "role": return ROLES.includes(v) ? "" : "Choose your role.";
    case "board": return BOARDS.includes(v) ? "" : "Choose your school's board.";
    case "city": return v.length < 2 || v.length > 80 ? "Tell us your school's city." : "";
  }
}
