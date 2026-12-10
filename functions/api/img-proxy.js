/**
 * Cloudflare Pages Function: /api/img-proxy?url=<encoded_https_url>
 * SSRF-hardened CORS image proxy so remote URLs never taint HTML5 Canvas export.
 */

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

function isPrivateHost(hostname) {
  const h = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    h === "localhost" ||
    h.endsWith(".local") ||
    h.endsWith(".internal") ||
    h === "0.0.0.0" ||
    h === "::1" ||
    h.startsWith("fe80:") ||
    h.startsWith("fc") ||
    h.startsWith("fd")
  ) {
    return true;
  }
  const m = h.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/);
  if (m) {
    const a = Number(m[1]);
    const b = Number(m[2]);
    if (a === 10 || a === 127 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
  }
  return false;
}

export async function onRequestGet(context) {
  const reqUrl = new URL(context.request.url);
  const raw = (reqUrl.searchParams.get("url") || "").trim();
  let target;
  try {
    target = new URL(raw);
  } catch {
    return new Response("Invalid URL", { status: 400 });
  }

  if (target.protocol !== "https:" && target.protocol !== "http:") {
    return new Response("Unsupported protocol", { status: 400 });
  }
  if (isPrivateHost(target.hostname)) {
    return new Response("Forbidden host", { status: 403 });
  }

  try {
    const upstream = await fetch(target.toString(), {
      redirect: "follow",
      headers: {
        "User-Agent": "cpu-gpu-meme-img-proxy/1.0",
        Accept: "image/avif,image/webp,image/png,image/jpeg,image/svg+xml,image/*;q=0.8"
      }
    });
    if (!upstream.ok) {
      return new Response("Upstream image fetch failed", { status: 502 });
    }
    const ctype = (upstream.headers.get("content-type") || "").toLowerCase();
    if (!ctype.startsWith("image/")) {
      return new Response("Target is not an image", { status: 415 });
    }
    const clen = Number(upstream.headers.get("content-length") || "0");
    if (clen > MAX_BYTES) {
      return new Response("Image too large", { status: 413 });
    }

    const buf = await upstream.arrayBuffer();
    if (buf.byteLength > MAX_BYTES) {
      return new Response("Image too large", { status: 413 });
    }

    return new Response(buf, {
      status: 200,
      headers: {
        "Content-Type": ctype,
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "public, max-age=3600",
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch {
    return new Response("Proxy fetch error", { status: 502 });
  }
}
