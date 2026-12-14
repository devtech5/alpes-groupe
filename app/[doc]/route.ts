import { MARKDOWN_DOCS, markdown } from "@/lib/markdown";

// Versions Markdown des pages : /index.md, /groupe.md, /tapis-clean.md…
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return MARKDOWN_DOCS.map((doc) => ({ doc }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ doc: string }> }) {
  const { doc } = await params;
  const body = markdown(doc);
  if (body === undefined) return new Response("Not found", { status: 404 });
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      Link: '</llms.txt>; rel="describedby"; type="text/plain"',
    },
  });
}
