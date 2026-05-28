#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import express from "express";
import TelegramBot from "node-telegram-bot-api";
import { z } from "zod";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
if (!BOT_TOKEN) {
  console.error("❌ Thiếu TELEGRAM_BOT_TOKEN!");
  process.exit(1);
}

const bot = new TelegramBot(BOT_TOKEN);
const app = express();
app.use(express.json());

// ── MCP Server ──────────────────────────────────────────────
const server = new McpServer({
  name: "telegram-mcp",
  version: "1.0.0",
});

// Tool: Gửi tin nhắn
server.tool(
  "send_message",
  "Gửi tin nhắn văn bản đến Telegram",
  {
    chat_id: z.string().describe("Chat ID người nhận (số hoặc @username)"),
    message: z.string().describe("Nội dung tin nhắn"),
  },
  async ({ chat_id, message }) => {
    const result = await bot.sendMessage(chat_id, message, { parse_mode: "Markdown" });
    return {
      content: [{ type: "text", text: `✅ Gửi thành công! Message ID: ${result.message_id}` }],
    };
  }
);

// Tool: Gửi ảnh
server.tool(
  "send_photo",
  "Gửi ảnh kèm caption đến Telegram",
  {
    chat_id: z.string().describe("Chat ID người nhận"),
    photo_url: z.string().describe("URL ảnh cần gửi"),
    caption: z.string().optional().describe("Chú thích ảnh"),
  },
  async ({ chat_id, photo_url, caption }) => {
    const result = await bot.sendPhoto(chat_id, photo_url, { caption: caption || "" });
    return {
      content: [{ type: "text", text: `✅ Gửi ảnh thành công! Message ID: ${result.message_id}` }],
    };
  }
);

// Tool: Lấy thông tin chat
server.tool(
  "get_chat_info",
  "Lấy thông tin chat hoặc user Telegram",
  {
    chat_id: z.string().describe("Chat ID cần lấy thông tin"),
  },
  async ({ chat_id }) => {
    const chat = await bot.getChat(chat_id);
    return {
      content: [{ type: "text", text: JSON.stringify(chat, null, 2) }],
    };
  }
);

// ── HTTP Endpoint ──────────────────────────────────────────
app.post("/mcp", async (req, res) => {
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
});

app.get("/health", (_, res) => res.json({ status: "ok", name: "telegram-mcp" }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Telegram MCP Server chạy tại port ${PORT}`);
  console.log(`📡 MCP endpoint: http://localhost:${PORT}/mcp`);
});
