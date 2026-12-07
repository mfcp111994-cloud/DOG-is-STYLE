const http = require("http");
const fs = require("fs");
const path = require("path");
const { execFile } = require("child_process");

const PORT = Number(process.env.PORT) || 4173;
const HOST = "0.0.0.0";
const ROOT_DIR = __dirname;
const COBOL_BIN = path.join(ROOT_DIR, "backend", "shop");
const MAX_COBOL_BUFFER = 10 * 1024 * 1024; // 10 MB

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
};

function formatPesosFromCentavos(centavos) {
  const safeCentavos = Number.isFinite(Number(centavos)) ? Math.round(Number(centavos)) : 0;
  const pesos = safeCentavos / 100;
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(pesos);
}

function parseCobolJson(rawStdout) {
  const trimmed = String(rawStdout || "").trim();
  if (!trimmed) {
    throw new Error("Empty output from COBOL backend.");
  }

  try {
    return JSON.parse(trimmed);
  } catch (_) {
    const lines = trimmed
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    for (let i = lines.length - 1; i >= 0; i -= 1) {
      try {
        return JSON.parse(lines[i]);
      } catch (_) {
        // Continue checking earlier lines
      }
    }

    throw new Error(`Invalid JSON from COBOL backend: ${trimmed.slice(0, 200)}`);
  }
}

function runCobolShop(args = [], stdinText = "") {
  return new Promise((resolve, reject) => {
    if (!fs.existsSync(COBOL_BIN)) {
      reject(new Error("COBOL binary not found at backend/shop. Run `npm run build:cobol` first."));
      return;
    }

    const child = execFile(
      COBOL_BIN,
      args,
      {
        cwd: ROOT_DIR,
        timeout: 15000,
        maxBuffer: MAX_COBOL_BUFFER,
      },
      (error, stdout, stderr) => {
        if (error) {
          const detail = stderr && stderr.trim() ? stderr.trim() : error.message;
          reject(new Error(detail));
          return;
        }
        resolve({
          stdout: stdout ? stdout.trim() : "",
          stderr: stderr ? stderr.trim() : "",
        });
      }
    );

    if (child.stdin) {
      if (stdinText) {
        child.stdin.write(stdinText);
      }
      child.stdin.end();
    }
  });
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function parseRequestBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk.toString("utf8");
      if (raw.length > 1e6) {
        reject(new Error("Request body too large"));
      }
    });
    req.on("end", () => {
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch (_) {
        reject(new Error("Invalid JSON payload"));
      }
    });
    req.on("error", reject);
  });
}

function serveStaticFile(req, res) {
  const urlPath = (req.url || "/").split("?")[0];
  const relativePath = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
  const resolvedPath = path.resolve(ROOT_DIR, relativePath);

  if (!resolvedPath.startsWith(ROOT_DIR + path.sep) && resolvedPath !== ROOT_DIR) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }

  fs.stat(resolvedPath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }

    const ext = path.extname(resolvedPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    res.writeHead(200, {
      "Content-Type": contentType,
      "Cache-Control": "no-store",
    });
    fs.createReadStream(resolvedPath).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  const method = req.method || "GET";
  const urlPath = (req.url || "/").split("?")[0];

  try {
    if (method === "GET" && urlPath === "/api/products") {
      const result = await runCobolShop(["--list"]);
      const parsed = parseCobolJson(result.stdout);
      const products = Array.isArray(parsed.products) ? parsed.products : parsed;

      const enriched = products.map((item) => {
        const priceCentavos = Math.round(Number(item.priceCentavos ?? item.price_centavos ?? 0));
        return {
          ...item,
          priceCentavos,
          formattedPrice: formatPesosFromCentavos(priceCentavos),
        };
      });

      sendJson(res, 200, {
        brand: "DOG is STYLE",
        currency: "PHP",
        products: enriched,
      });
      return;
    }

    if (method === "POST" && urlPath === "/api/order") {
      const body = await parseRequestBody(req);
      const items = Array.isArray(body.items) ? body.items : [];

      if (items.length === 0) {
        sendJson(res, 400, { error: "Basket is empty." });
        return;
      }

      const normalizedItems = items.map((entry) => ({
        id: String(entry.id ?? entry.code ?? ""),
        qty: Math.max(1, Math.floor(Number(entry.qty ?? entry.quantity ?? 1))),
      }));

      const result = await runCobolShop(["--order"], JSON.stringify({ items: normalizedItems }));
      const cobolResult = parseCobolJson(result.stdout);

      const subtotalCentavos = Math.round(
        Number(cobolResult.subtotalCentavos ?? cobolResult.subtotal_centavos ?? cobolResult.totalCentavos ?? 0)
      );
      const totalCentavos = Math.round(
        Number(cobolResult.totalCentavos ?? cobolResult.total_centavos ?? subtotalCentavos)
      );

      sendJson(res, 200, {
        ...cobolResult,
        brand: "DOG is STYLE",
        currency: "PHP",
        subtotalCentavos,
        totalCentavos,
        formattedSubtotal: formatPesosFromCentavos(subtotalCentavos),
        formattedTotal: formatPesosFromCentavos(totalCentavos),
      });
      return;
    }

    if (method === "POST" && urlPath === "/api/reset-stock") {
      const result = await runCobolShop(["--reset"]);
      let cobolResult = {};
      try {
        cobolResult = parseCobolJson(result.stdout);
      } catch (_) {
        cobolResult = { ok: true };
      }

      sendJson(res, 200, {
        ...cobolResult,
        brand: "DOG is STYLE",
        ok: true,
      });
      return;
    }

    serveStaticFile(req, res);
  } catch (err) {
    sendJson(res, 500, {
      error: err && err.message ? err.message : "Internal server error",
    });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`DOG is STYLE server listening on http://${HOST}:${PORT}`);
});