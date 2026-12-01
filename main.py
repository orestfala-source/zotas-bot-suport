
import os
import telebot
from telebot.types import InlineKeyboardMarkup, InlineKeyboardButton

TOKEN = os.getenv("9299852253:AAGF9CzQQ7zES3T5Qxge_DRsMt2Dwgqdoyw")

if not TOKEN:
    raise RuntimeError("BOT_TOKEN is not configured")

bot = telebot.TeleBot(TOKEN)

LANGUAGES = {
    "uk": "Українська 🇺🇦",
    "ru": "Русский 🇷🇺",
    "pl": "Polski 🇵🇱",
    "en": "English 🇬🇧",
    "de": "Deutsch 🇩🇪",
}

TEXTS = {
    "uk": "Вітаємо! Оберіть мову підтримки:",
    "ru": "Добро пожаловать! Выберите язык поддержки:",
    "pl": "Witamy! Wybierz język obsługi:",
    "en": "Welcome! Choose your support language:",
    "de": "Willkommen! Wählen Sie Ihre Support-Sprache:",
}

user_languages = {}


@bot.message_handler(commands=["start"])
def start(message):
    keyboard = InlineKeyboardMarkup(row_width=2)

    for code, name in LANGUAGES.items():
        keyboard.add(
            InlineKeyboardButton(name, callback_data=f"lang_{code}")
        )

    bot.send_message(
        message.chat.id,
        "🌍 Choose your language / Оберіть мову:",
        reply_markup=keyboard
    )


@bot.callback_query_handler(func=lambda call: call.data.startswith("lang_"))
def choose_language(call):
    language = call.data.replace("lang_", "")
    user_languages[call.from_user.id] = language

    bot.answer_callback_query(call.id)

    bot.send_message(
        call.message.chat.id,
        TEXTS[language]
    )


@bot.message_handler(func=lambda message: True)
def receive_message(message):
    language = user_languages.get(message.from_user.id, "uk")

    replies = {
        "uk": "Дякуємо! Бот працює. Незабаром тут буде служба підтримки.",
        "ru": "Спасибо! Бот работает. Скоро здесь появится служба поддержки.",
        "pl": "Dziękujemy! Bot działa. Wkrótce pojawi się tutaj pomoc techniczna.",
        "en": "Thank you! The bot is working. Support will be available here soon.",
        "de": "Danke! Der Bot funktioniert. Der Support wird bald hier verfügbar sein.",
    }

    bot.send_message(message.chat.id, replies[language])


print("Bot is running...")
bot.infinity_polling()
