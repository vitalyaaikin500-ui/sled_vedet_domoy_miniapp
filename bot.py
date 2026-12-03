"""Простой Telegram-бот для открытия Mini App.
Переменные окружения: BOT_TOKEN и MINI_APP_URL (HTTPS).
"""
import json
import os
import time
import urllib.parse
import urllib.request

TOKEN = os.environ.get("BOT_TOKEN", "")
MINI_APP_URL = os.environ.get("MINI_APP_URL", "")
if not TOKEN or not MINI_APP_URL.startswith("https://"):
    raise SystemExit("Задай BOT_TOKEN и HTTPS MINI_APP_URL.")

API = f"https://api.telegram.org/bot{TOKEN}/"

def call(method, payload=None):
    data = urllib.parse.urlencode(payload or {}).encode()
    req = urllib.request.Request(API + method, data=data)
    with urllib.request.urlopen(req, timeout=40) as r:
        return json.loads(r.read().decode())

def send_start(chat_id):
    keyboard = {"inline_keyboard": [[{
        "text": "▶ Играть в «След ведёт домой»",
        "web_app": {"url": MINI_APP_URL}
    }]]}
    call("sendMessage", {
        "chat_id": chat_id,
        "text": "«След ведёт домой» — визуальная новелла по первому сезону.\\n\\nЛето в Заречье. История Макса только начинается.",
        "reply_markup": json.dumps(keyboard, ensure_ascii=False)
    })

def main():
    offset = 0
    print("Бот запущен.")
    while True:
        try:
            updates = call("getUpdates", {"timeout": 30, "offset": offset})
            for update in updates.get("result", []):
                offset = update["update_id"] + 1
                msg = update.get("message", {})
                if msg.get("text", "").startswith("/start") and msg.get("chat"):
                    send_start(msg["chat"]["id"])
        except KeyboardInterrupt:
            break
        except Exception as exc:
            print("Ошибка:", exc)
            time.sleep(3)

if __name__ == "__main__":
    main()
