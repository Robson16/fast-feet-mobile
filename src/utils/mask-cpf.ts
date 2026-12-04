export function unmaskCpf(value: string): string {
  return value.replace(/\D/g, "").slice(0, 11);
}

export function maskCpf(value: string): string {
  const digits = unmaskCpf(value);

  return digits
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}
