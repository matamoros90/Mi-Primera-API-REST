import { HttpError } from "./errors.js";

export async function readJsonBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }

  const rawBody = Buffer.concat(chunks).toString("utf8").trim();
  if (!rawBody) {
    return {};
  }

  const contentType = req.headers["content-type"] ?? "";
  if (!contentType.includes("application/json")) {
    throw new HttpError(400, 'Content-Type must be "application/json".');
  }

  try {
    const parsed = JSON.parse(rawBody);
    if (parsed === null || Array.isArray(parsed) || typeof parsed !== "object") {
      throw new HttpError(400, "Body must be a JSON object.");
    }
    return parsed;
  } catch (error) {
    if (error instanceof HttpError) {
      throw error;
    }
    throw new HttpError(400, "Invalid JSON body.");
  }
}

export function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

export function sendNoContent(res) {
  res.statusCode = 204;
  res.end();
}

export function handleError(res, error) {
  if (error instanceof HttpError) {
    sendJson(res, error.statusCode, { error: error.message });
    return;
  }

  sendJson(res, 500, { error: "Internal server error." });
}
