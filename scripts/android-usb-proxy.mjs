import http from "node:http";

const origin = "https://localhost";
const backend = { hostname: "127.0.0.1", port: 8000 };

function corsHeaders(request) {
  if (request.headers.origin !== origin) return {};
  return {
    "access-control-allow-origin": origin,
    "access-control-allow-methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
    "access-control-allow-headers": request.headers["access-control-request-headers"] || "authorization, content-type",
    "access-control-allow-credentials": "true",
    vary: "Origin",
  };
}

const server = http.createServer((request, response) => {
  if (request.method === "OPTIONS" && request.headers.origin === origin) {
    response.writeHead(204, corsHeaders(request));
    response.end();
    return;
  }
  const headers = { ...request.headers, host: "127.0.0.1:8000" };
  const upstream = http.request({ ...backend, path: request.url, method: request.method, headers }, (result) => {
    const resultHeaders = { ...result.headers };
    delete resultHeaders["access-control-allow-origin"];
    delete resultHeaders["access-control-allow-credentials"];
    response.writeHead(result.statusCode, { ...resultHeaders, ...corsHeaders(request) });
    result.pipe(response);
  });
  upstream.on("error", (error) => {
    console.error("Local backend connection failed:", error.message);
    if (!response.headersSent) response.writeHead(502, corsHeaders(request));
    response.end("Local backend connection failed");
  });
  request.pipe(upstream);
});

server.on("upgrade", (request, socket, head) => {
  const upstream = http.request({
    ...backend,
    path: request.url,
    headers: { ...request.headers, host: "127.0.0.1:8000" },
  });
  upstream.on("upgrade", (result, upstreamSocket, upstreamHead) => {
    socket.write(`HTTP/${result.httpVersion} ${result.statusCode} ${result.statusMessage}\r\n`);
    for (let i = 0; i < result.rawHeaders.length; i += 2) {
      socket.write(`${result.rawHeaders[i]}: ${result.rawHeaders[i + 1]}\r\n`);
    }
    socket.write("\r\n");
    if (upstreamHead.length) socket.write(upstreamHead);
    if (head.length) upstreamSocket.write(head);
    upstreamSocket.on("error", (error) => console.error("Backend socket failed:", error.message));
    socket.on("error", (error) => console.error("Device socket failed:", error.message));
    upstreamSocket.pipe(socket).pipe(upstreamSocket);
  });
  upstream.on("response", (result) => {
    socket.end(`HTTP/1.1 ${result.statusCode} ${result.statusMessage}\r\nConnection: close\r\n\r\n`);
    result.resume();
  });
  upstream.on("error", (error) => {
    console.error("Local backend WebSocket failed:", error.message);
    socket.destroy();
  });
  upstream.end();
});

server.listen(18000, "127.0.0.1", () => {
  console.log("Android USB proxy listening on 127.0.0.1:18000; backend 127.0.0.1:8000");
});
