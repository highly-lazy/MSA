// Finds the chat and topic IDs the website needs, and can send a test message.
//
//   npm run telegram                      -> bot info + every chat/topic the bot has seen
//   npm run telegram -- send <chat> [topic] -> send a test message there
//
// The token is read from TELEGRAM_BOT_TOKEN (environment or .env.local).
// Before running: add the bot to your group and post any message in it
// (in a group with Topics, post one message in each topic).
import fs from 'node:fs'

function token() {
  if (process.env.TELEGRAM_BOT_TOKEN) return process.env.TELEGRAM_BOT_TOKEN
  try {
    const m = fs.readFileSync('.env.local', 'utf8').match(/^TELEGRAM_BOT_TOKEN=(.+)$/m)
    if (m) return m[1].trim().replace(/^["']|["']$/g, '')
  } catch {}
  console.error('No TELEGRAM_BOT_TOKEN. Put it in .env.local:  TELEGRAM_BOT_TOKEN=123456:ABC...')
  process.exit(1)
}

const T = token()
const api = async (method, body) => {
  const res = await fetch(`https://api.telegram.org/bot${T}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body ?? {}),
  })
  const j = await res.json()
  if (!j.ok) throw new Error(`${method}: ${j.description}`)
  return j.result
}

const [cmd, chat, topic] = process.argv.slice(2)

if (cmd === 'send') {
  if (!chat) throw new Error('Usage: npm run telegram -- send <chat_id> [topic_id]')
  await api('sendMessage', {
    chat_id: chat,
    ...(topic ? { message_thread_id: Number(topic) } : {}),
    parse_mode: 'HTML',
    text: '✅ <b>MSA website test</b>\nLeads will arrive here.',
  })
  console.log('Sent. Check Telegram.')
  process.exit(0)
}

const me = await api('getMe')
console.log(`Bot: @${me.username} (${me.first_name})`)
const hook = await api('getWebhookInfo')
if (hook.url) console.log(`! A webhook is set (${hook.url}); getUpdates returns nothing while it is.`)

const updates = await api('getUpdates', { allowed_updates: ['message', 'my_chat_member', 'channel_post'] })
const chats = new Map()
for (const u of updates) {
  const m = u.message || u.channel_post || u.my_chat_member
  if (!m?.chat) continue
  const c = chats.get(m.chat.id) ?? { title: m.chat.title || m.chat.username || m.chat.first_name, type: m.chat.type, forum: !!m.chat.is_forum, topics: new Map() }
  if (u.message?.message_thread_id) {
    const name = u.message.reply_to_message?.forum_topic_created?.name || u.message.forum_topic_created?.name || '(topic)'
    c.topics.set(u.message.message_thread_id, name)
  }
  if (u.message?.forum_topic_created) c.topics.set(u.message.message_thread_id, u.message.forum_topic_created.name)
  chats.set(m.chat.id, c)
}

if (!chats.size) {
  console.log('\nNo chats yet. Add the bot to your group, post a message in it, then run this again.')
  process.exit(0)
}
console.log('\nChats the bot can see:')
for (const [id, c] of chats) {
  console.log(`  ${id}  ${c.title}  [${c.type}${c.forum ? ', topics on' : ''}]`)
  for (const [tid, name] of c.topics) console.log(`      topic ${tid}  ${name}`)
}
console.log(`
Put these in Vercel → Settings → Environment Variables:
  TELEGRAM_BOT_TOKEN = <your token>
  One group, no topics:   TELEGRAM_CHAT_SHIPPER / _DRIVER / _GENERAL = <chat id>
  One group with topics:  TELEGRAM_CHAT_ID = <chat id>, TELEGRAM_TOPIC_SHIPPER / _DRIVER / _GENERAL = <topic ids>`)
