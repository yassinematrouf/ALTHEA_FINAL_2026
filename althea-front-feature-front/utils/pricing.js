export const VAT_RATE = 0.2;

export function amountHTToTTC(ht) {
  return Number(ht ?? 0) * (1 + VAT_RATE);
}

export function amountVAT(ht) {
  return Number(ht ?? 0) * VAT_RATE;
}

export function formatEuro(amount) {
  return Number(amount ?? 0).toLocaleString("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
