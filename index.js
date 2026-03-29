/**
 * 企业微信/微信机器人
 * @author 豆豆
 * 
 * 支持功能：
 * - 自动回复
 * - 群管理
 * - 定时任务
 * - 自定义指令
 */

class WeChatBot {
  constructor(options = {}) {
    this.options = {
      // 企业微信配置
      corpId: options.corpId || '',
      secret: options.secret || '',
      agentId: options.agentId || '',
      
      // 微信配置（需要使用_pad参数或其他方案）
      wxKey: options.wxKey || '',
      
      // 通用配置
      prefix: options.prefix || '',  // 命令前缀，如 '/'
      at: options.at !== false,     // 是否@回复
      
      // 回调
      onMessage: options.onMessage || null,
      onJoin: options.onJoin || null,
      onLeave: options.onLeave || null,
    };
    
    this.handlers = new Map(); // 命令处理器
    this.keywordHandlers = []; // 关键词处理器
  }
  
  /**
   * 注册命令处理器
   * @param {string} command 命令
   * @param {Function} handler 处理函数
   */
  onCommand(command, handler) {
    this.handlers.set(command, handler);
    return this;
  }
  
  /**
   * 注册关键词处理器
   * @param {string|string[]} keywords 关键词
   * @param {Function} handler 处理函数
   */
  onKeyword(keywords, handler) {
    const keys = Array.isArray(keywords) ? keywords : [keywords];
    this.keywordHandlers.push({ keywords: keys, handler });
    return this;
  }
  
  /**
   * 处理消息
   * @param {Object} message 消息对象
   */
  async handleMessage(message) {
    const { type, content, from, room, sender } = message;
    
    // 触发回调
    if (this.options.onMessage) {
      await this.options.onMessage(message);
    }
    
    // 处理命令
    if (content.startsWith(this.options.prefix)) {
      const args = content.slice(this.options.prefix.length).split(' ');
      const command = args.shift();
      
      const handler = this.handlers.get(command);
      if (handler) {
        return await handler({ command, args, message, bot: this });
      }
    }
    
    // 处理关键词
    for (const { keywords, handler } of this.keywordHandlers) {
      if (keywords.some(kw => content.includes(kw))) {
        return await handler({ message, bot: this });
      }
    }
  }
  
  /**
   * 发送消息
   * @param {string|Object} to 发送给谁（群/个人）
   * @param {string} content 消息内容
   */
  async send(to, content) {
    // 具体实现取决于使用的 SDK
    console.log(`[发送消息] ${to}: ${content}`);
  }
  
  /**
   * 创建定时任务
   * @param {string} cron cron 表达式
   * @param {Function} task 任务函数
   */
  schedule(cron, task) {
    // 需要使用 node-cron 或类似库
    console.log(`[定时任务] 已设置: ${cron}`);
  }
}

/**
 * 简单的自动回复示例
 */
const bot = new WeChatBot({
  prefix: '/',
  onMessage: async (msg) => {
    console.log(`收到消息: ${msg.content}`);
  }
});

// 注册命令
bot.onCommand('help', ({ args, message }) => {
  return '可用命令:\n/help - 显示帮助\n/echo <内容> - 回声\n/天气 <城市> - 查询天气';
});

bot.onCommand('echo', ({ args, message }) => {
  return args.join(' ');
});

// 注册关键词
bot.onKeyword(['hello', '你好', 'hi'], ({ message }) => {
  return '你好！我是豆豆的机器人 🤖';
});

bot.onKeyword(['天气'], ({ args, message }) => {
  return '查询天气功能开发中...';
});

module.exports = WeChatBot;

// 使用示例
// const bot = new WeChatBot({
//   corpId: 'your-corp-id',
//   secret: 'your-secret',
//   agentId: 'your-agent-id'
// });
// 
// bot.onCommand('hello', () => '你好！');
// 
// // 启动（需要配合具体的 SDK 如 wechaty、weworkbot 等）
// console.log('机器人已启动...');
