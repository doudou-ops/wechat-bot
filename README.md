# wechat-bot 🤖

> 企业微信/微信机器人 - 自动回复、定时任务、群管理

## 安装

```bash
npm install wechat-bot
```

## 快速开始

```javascript
const WeChatBot = require('wechat-bot');

const bot = new WeChatBot({
  prefix: '/',  // 命令前缀
  onMessage: async (msg) => {
    console.log('收到消息:', msg.content);
  }
});

// 注册命令
bot.onCommand('help', () => {
  return '可用命令:\n/help - 显示帮助\n/echo <内容> - 回声';
});

bot.onCommand('echo', ({ args }) => {
  return args.join(' ');
});

// 注册关键词自动回复
bot.onKeyword(['hello', '你好'], () => {
  return '你好！我是机器人 🤖';
});

console.log('机器人已启动...');
```

## API

### new WeChatBot(options)

创建机器人实例。

**Options:**
- `prefix` - 命令前缀，默认 '/'
- `at` - 是否@回复，默认 true
- `onMessage` - 消息回调
- `onJoin` - 有人入群回调
- `onLeave` - 有人退群回调

### bot.onCommand(command, handler)

注册命令处理器。

```javascript
bot.onCommand('hello', ({ args, message, bot }) => {
  return '你好！';
});
```

### bot.onKeyword(keywords, handler)

注册关键词处理器。

```javascript
bot.onKeyword(['你好', 'hello'], ({ message, bot }) => {
  return '见到你很高兴！';
});
```

### bot.send(to, content)

发送消息。

```javascript
await bot.send('群名', '大家好！');
```

### bot.schedule(cron, task)

设置定时任务。

```javascript
bot.schedule('0 9 * * *', () => {
  bot.send('群名', '早上好！');
});
```

## 实际使用

需要配合具体的 SDK 使用：

- **企业微信**: 使用微信和企业微信的 SDK
- **个人微信**: 需要使用 wechaty 或 itchat 等库（注意风险）

## License

MIT
