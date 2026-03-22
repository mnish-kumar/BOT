require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once("ready", () => {
  console.log("Bot is Ready!");
});

client.on("messageCreate", (message) => {
  const isBot = message.author.bot;
  const attachment = message.attachments;

  if (isBot) return;
  const msg = message.content.toLowerCase();

  if (msg === "hi") {
    return message.reply("Hello 👋");
  }

  if (msg === "how are you") {
    return message.reply("I'm fine 😄");
  }

  if (msg === "bye") {
    return message.reply("Goodbye!");
  }

  const isBotMentioned = message.mentions.has(client.user);
  if (isBotMentioned) {
    message.reply("You mentioned me! How can I assist you?");
  }
});

client.login(process.env.DISCORD_BOT_TOKEN);
