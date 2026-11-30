// Negociación de contenido para agentes: quien pide Markdown recibe
// el contenido completo de la página (llms-full.txt). Cualquier otro
// Accept sigue el flujo normal (la página HTML).
export const config = { matcher: "/" };

export default function middleware(request) {
  const accept = (request.headers.get("accept") || "").toLowerCase();
  if (accept.includes("text/markdown")) {
    return fetch(new URL("/llms-full.txt", request.url));
  }
  return undefined;
}
