export const validateBirth = (val: string) => !val || /^\d{2}\.\d{2}\.\d{4}$/.test(val);

export const appendPhoneNote = (notes: string | undefined, phone: string | undefined) =>
  (notes ?? "") + (notes ? " | " : "") + `phone:${phone ?? ""}`;
