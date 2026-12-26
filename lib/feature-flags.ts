/**
 * Feature flags globais da página pública do Zpay.
 *
 * Configure via variáveis de ambiente (ex.: `.env.local` ou painel da Vercel):
 * - NEXT_PUBLIC_ENABLE_STONE_PARTNER=true  -> exibe integração com maquininha Stone e selo Stone Partner Program
 * - NEXT_PUBLIC_ENABLE_STONE_PARTNER=false -> oculta todas as seções/referências à Stone
 */
function parseBooleanFlag(
  value: string | undefined,
  defaultValue: boolean
): boolean {
  if (value === undefined || value.trim() === "") {
    return defaultValue;
  }

  return ["true", "1", "yes", "on"].includes(value.trim().toLowerCase());
}

export const featureFlags = {
  stonePartner: parseBooleanFlag(
    process.env.NEXT_PUBLIC_ENABLE_STONE_PARTNER,
    false
  ),
} as const;
