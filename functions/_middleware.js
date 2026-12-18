function timingSafeEqual(a, b) {
  const enc = new TextEncoder();
  const bufA = enc.encode(String(a));
  const bufB = enc.encode(String(b));
  const len = Math.max(bufA.length, bufB.length);
  let diff = bufA.length ^ bufB.length;
  for (let i = 0; i < len; i++) {
    diff |= (bufA[i] || 0) ^ (bufB[i] || 0);
  }
  return diff === 0;
}

function unauthorizedResponse() {
  return new Response("Authentication required.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Mohammed Al-Wahhabi Preview", charset="UTF-8"',
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "no-store, no-cache, must-revalidate",
    },
  });
}

export async function onRequest(context) {
  const expectedUser = context.env.BASIC_AUTH_USER;
  const expectedPass = context.env.BASIC_AUTH_PASS;

  // Fail closed if auth secrets are not configured
  if (!expectedUser || !expectedPass) {
    return unauthorizedResponse();
  }

  const authHeader = context.request.headers.get("Authorization") || "";
  if (!authHeader.startsWith("Basic ")) {
    return unauthorizedResponse();
  }

  let decoded = "";
  try {
    decoded = atob(authHeader.slice(6).trim());
  } catch {
    return unauthorizedResponse();
  }

  const sepIdx = decoded.indexOf(":");
  if (sepIdx === -1) {
    return unauthorizedResponse();
  }

  const user = decoded.slice(0, sepIdx);
  const pass = decoded.slice(sepIdx + 1);

  if (!timingSafeEqual(user, expectedUser) || !timingSafeEqual(pass, expectedPass)) {
    return unauthorizedResponse();
  }

  const response = await context.next();
  const newResponse = new Response(response.body, response);
  newResponse.headers.set("X-Robots-Tag", "noindex, nofollow");
  return newResponse;
}
