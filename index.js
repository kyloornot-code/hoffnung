const mineflayer = require('mineflayer')

function startBot() {
  const bot = mineflayer.createBot({
    host: "vdsschule.falixsrv.me",
    port: 25565,
    username: "ZQA721312", // oder email BEI Premium
    version: false
  })

  bot.on('end', () => {
    console.log("Bot disconnected – restarting in 5s")
    setTimeout(startBot, 5000)
  })

  bot.on('error', (err) => console.log(err))
}

startBot()