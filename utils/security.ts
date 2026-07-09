export function sanitizeText(input: string) {
  return input.replace(/[<>]/g, "").trim();
}

export function getRequestIp(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}
