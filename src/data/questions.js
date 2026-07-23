export const languages = {
  A: {
    code: 'A',
    name: '肯定的言辞',
    shortDescription: '真诚的称赞、鼓励与感谢，会让你清楚地感到自己被看见。',
    action: '把赞美说得具体，也主动告诉伴侣，哪些话最能给你力量。',
    phrase: '我很在意你如何看待我。当你具体地肯定我时，我会感到很被爱。',
  },
  B: {
    code: 'B',
    name: '精心的时刻',
    shortDescription: '不被打扰的陪伴和专注交流，比单纯“待在一起”更重要。',
    action: '为彼此留出一段不看手机的时间，一起做事或好好聊天。',
    phrase: '我最需要的是你全心在场。哪怕时间不长，也会让我觉得和你很亲近。',
  },
  C: {
    code: 'C',
    name: '接受礼物',
    shortDescription: '礼物的价值在于“你想到了我”，心意与象征往往比价格更重要。',
    action: '记下对方无意间提到的喜好，在平常日子也送上小小心意。',
    phrase: '收到你特意为我选的东西时，我感受到的是你一直把我放在心上。',
  },
  D: {
    code: 'D',
    name: '服务的行动',
    shortDescription: '主动分担、兑现承诺和解决问题，是你最容易读懂的关心。',
    action: '将笼统的“帮帮我”换成清晰请求，也留意对方正在承受的具体压力。',
    phrase: '当你主动分担我手上的事，我会把这份行动理解为你对我的在乎。',
  },
  E: {
    code: 'E',
    name: '身体的接触',
    shortDescription: '拥抱、牵手和日常里温柔的触碰，会带来安全感与亲密感。',
    action: '在彼此都舒服的前提下，用拥抱、牵手或靠近来回应情绪。',
    phrase: '当你抱抱我、牵我的手，我会比听到很多话更快地安定下来。',
  },
}

export const questionTemplates = [
  { options: [{ code: 'A', text: '没有特殊原因，我就收到{ta}充满爱意的便条、短信或电子邮件。' }, { code: 'E', text: '{ta}会和我拥抱。' }] },
  { options: [{ code: 'B', text: '我可以与{ta}单独待在一起。' }, { code: 'D', text: '{ta}会做一些实际的事情来帮助我。' }] },
  { options: [{ code: 'C', text: '{ta}会给我一件小礼物来表示我们对彼此的爱。' }, { code: 'B', text: '我可以不受打扰地与{ta}共度闲暇时光。' }] },
  { options: [{ code: 'D', text: '{ta}会出乎意料地为我做一些事，比如给我的车加油或洗衣服。' }, { code: 'E', text: '{ta}和我互相触碰。' }] },
  { options: [{ code: 'E', text: '在公共场合{ta}会搂着我。' }, { code: 'C', text: '{ta}会送礼物给我，让我感到惊喜。' }] },
  { options: [{ code: 'B', text: '我可以和{ta}待在一起，即使我们什么也不做。' }, { code: 'E', text: '我们会牵着手。' }] },
  { options: [{ code: 'C', text: '{ta}会送我礼物。' }, { code: 'A', text: '{ta}会对我说“我爱你”。' }] },
  { options: [{ code: 'E', text: '我可以挨着{ta}坐。' }, { code: 'A', text: '{ta}会毫无理由地称赞我。' }] },
  { options: [{ code: 'B', text: '我有机会与{ta}一起消磨时光。' }, { code: 'C', text: '我会突然收到{ta}送的小礼物。' }] },
  { options: [{ code: 'A', text: '我会听到{ta}说“我为你骄傲”。' }, { code: 'D', text: '{ta}会帮助我做某项工作。' }] },
  { options: [{ code: 'B', text: '我会和{ta}一起做事。' }, { code: 'A', text: '{ta}会对我说支持的话。' }] },
  { options: [{ code: 'D', text: '{ta}为我做事，而不只是说说而已。' }, { code: 'E', text: '{ta}会拥抱我，让我感觉我们是在一起的。' }] },
  { options: [{ code: 'A', text: '我会听到{ta}的称赞。' }, { code: 'C', text: '{ta}会给我一些东西，表明{ta}真的想着我。' }] },
  { options: [{ code: 'B', text: '我能够陪在{ta}身边。' }, { code: 'E', text: '{ta}会抚摸或按摩我的背部。' }] },
  { options: [{ code: 'A', text: '{ta}会对我的成就作出积极的反应。' }, { code: 'D', text: '{ta}会为我做一些{ta}不太喜欢的事情。' }] },
  { options: [{ code: 'E', text: '{ta}经常和我亲吻。' }, { code: 'B', text: '{ta}对我关心的事情表现出兴趣。' }] },
  { options: [{ code: 'D', text: '{ta}会和我做一些我必须要完成的特殊项目。' }, { code: 'C', text: '{ta}会送我令人兴奋的礼物。' }] },
  { options: [{ code: 'A', text: '{ta}会称赞我的外表。' }, { code: 'B', text: '{ta}会花时间倾听我的想法，并且真的理解我的感受。' }] },
  { options: [{ code: 'E', text: '我们在公共场合有非性的身体接触。' }, { code: 'D', text: '{ta}会主动提出为我跑腿。' }] },
  { options: [{ code: 'D', text: '{ta}在我们分担的责任（家务、工作等）上会比平时多做一些。' }, { code: 'C', text: '我会得到{ta}用心挑选的礼物。' }] },
  { options: [{ code: 'B', text: '我们交谈时{ta}不会查看手机。' }, { code: 'D', text: '{ta}会特意做一些能够减轻我压力的事情。' }] },
  { options: [{ code: 'C', text: '我可以因为一件预期收到的礼物而期待某个节假日。' }, { code: 'A', text: '{ta}会对我说“我很感激你”。' }] },
  { options: [{ code: 'C', text: '{ta}独自旅行回来会给我带一件小礼物。' }, { code: 'D', text: '{ta}会做一些本是我负责，但我因为太累而没有做的事情。' }] },
  { options: [{ code: 'B', text: '在我说话时，{ta}不会打断我。' }, { code: 'C', text: '在我们的关系中，送礼物是重要的一部分。' }] },
  { options: [{ code: 'D', text: '在我累了的时候，{ta}会帮助我。' }, { code: 'B', text: '我能够和{ta}一起去某些地方共度时光。' }] },
  { options: [{ code: 'E', text: '{ta}和我在身体上很亲密。' }, { code: 'C', text: '在平时的生活中，{ta}会送我一件{ta}挑选的小礼物。' }] },
  { options: [{ code: 'A', text: '{ta}会对我说鼓励的话。' }, { code: 'B', text: '我可以和{ta}一起把时间花在共同的活动或爱好上。' }] },
  { options: [{ code: 'C', text: '{ta}会送我表示感谢的小礼物，让我感到惊喜。' }, { code: 'E', text: '在日常生活中，{ta}和我有频繁的身体接触。' }] },
  { options: [{ code: 'D', text: '在{ta}已经很忙的情况下，{ta}仍然会帮助我。' }, { code: 'A', text: '{ta}会特意告诉我：“我很感激你。”' }] },
  { options: [{ code: 'E', text: '我们分开一段时间后，再次相聚时会拥抱。' }, { code: 'A', text: '{ta}会对我说我对{ta}多么重要。' }] },
]

export function buildQuestions(partnerPronoun) {
  return questionTemplates.map((question) => ({
    options: question.options.map((option) => ({
      ...option,
      text: option.text.replaceAll('{ta}', partnerPronoun),
    })),
  }))
}
