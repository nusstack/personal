// 简历数据
export const resumeData = {
  name: '陈斌',
  title: 'Java后端工程师',
  email: '2964737747@qq.com',
  phone: '19373712978',
  avatar: null, // 用户可以后续添加头像

  about: {
    description: '热爱技术，专注于后端开发，具备良好的编码习惯和架构设计能力。拥有DDD领域驱动设计的实战经验，熟悉高并发系统设计与性能优化。善于在实践中持续优化方案，对新技术保持好奇心，乐于学习与探索。',
  },

  education: {
    school: '计算机科学与技术专业',
    degree: '本科',
    honors: ['蓝桥杯省级三等奖', 'CET-4'],
  },

  skills: {
    languages: ['Java'],
    frameworks: ['Spring', 'Spring Boot', 'MyBatis', 'MyBatis-Plus'],
    databases: ['MySQL', 'Redis'],
    middleware: ['RocketMQ', 'RabbitMQ', 'Nginx'],
    tools: ['Git', 'Maven', 'Docker'],
    concepts: ['DDD领域驱动设计', '设计模式', '高并发优化', '缓存策略'],
  },

  projects: [
    {
      id: 1,
      name: '拼团交易平台',
      period: '2026',
      techStack: ['SpringBoot', 'MyBatis', 'MySQL', 'Redis', 'RocketMQ', 'Docker'],
      description: '基于DDD领域驱动设计实现的拼团营销交易平台，围绕营销试算、人群标签过滤、营销锁单、拼团组队、交易结算等核心业务流程展开。',
      highlights: [
        '深入实践DDD架构，通过聚合根、值对象、领域服务构建订单领域模型',
        '设计Redis BitSet/BitMap人群标签系统，实现精准营销人群过滤',
        '多线程异步加载实现优惠试算并行处理，提升高并发性能',
        '设计规则树串联营销流程，极大提升程序可扩展性',
        '实现同步/异步责任链模式，应用于优惠试算、支付回调场景',
      ],
    },
    {
      id: 2,
      name: '智慧餐饮外卖管理系统',
      period: '2023',
      techStack: ['Spring Boot', 'MySQL', 'Redis', 'Nginx', 'Docker', 'JWT', 'WebSocket'],
      description: '前后端分离架构的外卖点餐系统，覆盖用户端与商家端，涵盖菜品浏览、购物车、在线下单、订单管理等核心业务。',
      highlights: [
        'Redis缓存热点数据，降低数据库QPS，优化接口响应时间',
        '基于JWT实现无状态登录认证，结合拦截器统一校验请求身份',
        '实现订单创建、金额计算、状态流转等核心流程',
        'WebSocket实现订单实时推送，提升商家处理效率',
      ],
    },
  ],

  selfEvaluation: '具备良好的工作态度与责任心，能够快速适应不同环境与团队节奏；善于在实践中持续优化方案，提升效率与质量；对新技术保持好奇心，乐于学习与探索，具备主动解决复杂问题的能力。',
}
