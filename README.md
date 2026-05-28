# 🤖 Telegram MCP Server — Public Deploy

## Deploy lên Railway (miễn phí)

### Bước 1: Push code lên GitHub
```bash
git init
git add .
git commit -m "telegram mcp server"
# Tạo repo mới trên github.com rồi:
git remote add origin https://github.com/TEN_BAN/telegram-mcp.git
git push -u origin main
```

### Bước 2: Deploy Railway
1. Vào **railway.app** → đăng nhập bằng GitHub
2. Click **New Project → Deploy from GitHub Repo**
3. Chọn repo `telegram-mcp`
4. Vào **Variables** → thêm:
   - `TELEGRAM_BOT_TOKEN` = token từ @BotFather
5. Vào **Settings → Networking → Generate Domain**
6. Copy URL public (dạng `https://telegram-mcp-xxx.up.railway.app`)

### Bước 3: Add vào Claude.ai
1. Vào claude.ai → **Settings → Integrations → Add Custom Integration**
2. Điền:
   - **Name:** Telegram
   - **URL:** `https://telegram-mcp-xxx.up.railway.app/mcp`
3. Save → Done! ✅

## Sau khi setup
Nói với Claude: *"Gửi tin nhắn Telegram đến chat ID 123456: Xin chào!"*

## Lấy Chat ID của bạn
Tìm **@userinfobot** trên Telegram → gửi `/start` → nó trả về Chat ID
