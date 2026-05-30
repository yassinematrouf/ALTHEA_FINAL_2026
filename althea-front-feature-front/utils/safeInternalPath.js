// évite les open redirect sur ?next=
export function getSafeInternalPath(nextParam) {
  if (nextParam == null || typeof nextParam !== "string") return "/";

  let decoded;
  try {
    decoded = decodeURIComponent(nextParam.trim());
  } catch {
    return "/";
  }

  if (!decoded.startsWith("/")) return "/";
  if (decoded.startsWith("//")) return "/";

  const lower = decoded.toLowerCase();
  if (lower.includes("javascript:") || lower.includes("\\")) return "/";

  return decoded;
}
