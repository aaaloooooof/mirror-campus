import type { Scene, Proposal, Task, Course, Achievement, TimelineEvent, Speech, TrackingProposal, ChatMessage } from '@/types';

export const scenes: Scene[] = [
  { id: '1', name: '教学楼走廊', type: 'indoor', heat: 'high', problemCount: 6, x: 30, y: 35, image: '/images/scene-corridor.jpg', description: '教学楼走廊是连接各个教室的主要通道，每天有超过2000名学生经过。走廊宽度约3米，两侧设有公告栏和储物柜。', problems: [{ id: 'p1', title: '走廊灯光昏暗', description: '部分走廊区域灯光不足，影响学生阅读和通行安全', heat: 'high' }, { id: 'p2', title: '公告栏信息过载', description: '公告栏贴满过期通知，重要信息被淹没', heat: 'medium' }, { id: 'p3', title: '走廊噪音大', description: '课间走廊噪音超过80分贝', heat: 'high' }] },
  { id: '2', name: '操场', type: 'outdoor', heat: 'high', problemCount: 8, x: 65, y: 60, image: '/images/scene-playground.jpg', description: '操场是学校最大的户外空间，总面积约8000平方米，包含400米跑道、两个篮球场和一个足球场。每天有超过1000名学生在此活动。', problems: [{ id: 'p4', title: '操场垃圾桶容量不足', description: '午餐后垃圾桶经常在30分钟内填满', heat: 'high' }, { id: 'p5', title: '跑道雨后积水', description: '跑道排水不畅，雨后积水严重影响使用', heat: 'medium' }, { id: 'p6', title: '缺少遮阳休息区', description: '夏季操场缺少遮阳设施', heat: 'high' }, { id: 'p7', title: '噪音影响教学楼', description: '操场活动噪音影响临近教室上课', heat: 'high' }] },
  { id: '3', name: '食堂', type: 'indoor', heat: 'high', problemCount: 5, x: 50, y: 25, image: '/images/scene-cafeteria.jpg', description: '学校食堂可容纳800名学生同时就餐，提供早中晚三餐。', problems: [{ id: 'p8', title: '餐具摆放点太少', description: '高峰期餐具供应不足', heat: 'high' }, { id: 'p9', title: '排队时间过长', description: '午餐高峰期排队超过15分钟', heat: 'medium' }] },
  { id: '4', name: '图书馆', type: 'indoor', heat: 'medium', problemCount: 3, x: 20, y: 50, image: '/images/scene-library.jpg', description: '学校图书馆藏书5万余册，设有阅览室和自习区。', problems: [{ id: 'p10', title: '座位不足', description: '考试期间座位严重不足', heat: 'medium' }, { id: 'p11', title: '新书更新慢', description: '图书更新周期长', heat: 'low' }] },
  { id: '5', name: '校门口', type: 'outdoor', heat: 'medium', problemCount: 4, x: 15, y: 80, image: '/images/scene-gate.jpg', description: '学校正门口，上下学高峰期人流量大。', problems: [{ id: 'p12', title: '交通拥堵', description: '接送车辆造成拥堵', heat: 'high' }] },
  { id: '6', name: '花园绿地', type: 'outdoor', heat: 'medium', problemCount: 3, x: 75, y: 30, image: '/images/scene-garden.jpg', description: '校园花园和绿化区域。', problems: [{ id: 'p13', title: '长椅不足', description: '缺少休息长椅', heat: 'medium' }] },
  { id: '7', name: '科学实验室', type: 'indoor', heat: 'medium', problemCount: 2, x: 40, y: 45, image: '/images/scene-lab.jpg', description: '理化生实验室。', problems: [{ id: 'p14', title: '设备老旧', description: '部分实验设备需要更新', heat: 'medium' }] },
  { id: '8', name: '美术教室', type: 'indoor', heat: 'low', problemCount: 1, x: 35, y: 55, image: '/images/scene-classroom.jpg', description: '美术和手工教室。', problems: [{ id: 'p15', title: '采光不足', description: '北向教室光线较暗', heat: 'low' }] },
  { id: '9', name: '音乐教室', type: 'indoor', heat: 'low', problemCount: 1, x: 45, y: 55, image: '/images/scene-classroom.jpg', description: '音乐和合唱教室。', problems: [{ id: 'p16', title: '隔音效果差', description: '声音影响其他教室', heat: 'low' }] },
  { id: '10', name: '停车场', type: 'facility', heat: 'medium', problemCount: 3, x: 80, y: 70, image: '/images/scene-parking.jpg', description: '教职工停车场。', problems: [{ id: 'p17', title: '车位不足', description: '车位紧张', heat: 'medium' }] },
  { id: '11', name: '卫生间', type: 'facility', heat: 'high', problemCount: 7, x: 55, y: 40, image: '/images/scene-washroom.jpg', description: '教学楼卫生间。', problems: [{ id: 'p18', title: '高峰期排队', description: '课间卫生间排队严重', heat: 'high' }] },
  { id: '12', name: '楼梯间', type: 'indoor', heat: 'medium', problemCount: 2, x: 25, y: 35, image: '/images/scene-corridor.jpg', description: '教学楼楼梯间。', problems: [{ id: 'p19', title: '扶手损坏', description: '部分扶手松动', heat: 'medium' }] },
  { id: '13', name: '天台', type: 'outdoor', heat: 'low', problemCount: 1, x: 60, y: 20, image: '/images/scene-rooftop.jpg', description: '教学楼天台。', problems: [{ id: 'p20', title: '未充分利用', description: '天台空间闲置', heat: 'low' }] },
  { id: '14', name: '机房', type: 'indoor', heat: 'low', problemCount: 1, x: 50, y: 45, image: '/images/scene-computer.jpg', description: '计算机教室。', problems: [{ id: 'p21', title: '电脑老旧', description: '部分电脑运行缓慢', heat: 'low' }] },
  { id: '15', name: '体育馆', type: 'indoor', heat: 'medium', problemCount: 2, x: 70, y: 50, image: '/images/scene-gym.jpg', description: '室内体育馆。', problems: [{ id: 'p22', title: '开放时间有限', description: '课后开放时间不足', heat: 'medium' }] },
];

export const proposals: Proposal[] = [
  { id: '1', title: '关于增加食堂餐具摆放点的建议', category: '校园环境', status: 'adopted', summary: '在食堂增设3个餐具摆放点，分散设置以减少高峰拥堵...', author: '张明', authorClass: '初2025级3班', authorAvatar: '/images/avatar-student-1.jpg', time: '2小时前', votes: 89, comments: 23, heat: 'high' },
  { id: '2', title: '每层教学楼设置图书角', category: '校园文化', status: 'reviewing', summary: '在每层教学楼走廊设置小型图书角，方便学生课间阅读...', author: '王芳', authorClass: '初2025级5班', authorAvatar: '/images/avatar-student-2.jpg', time: '1天前', votes: 56, comments: 18, heat: 'medium' },
  { id: '3', title: '操场增设遮阳休息区', category: '设施改善', status: 'reviewing', summary: '在操场周边增设遮阳棚和长椅，为学生提供休息场所...', author: '李强', authorClass: '初2024级2班', authorAvatar: '/images/avatar-student-1.jpg', time: '3天前', votes: 112, comments: 31, heat: 'high' },
  { id: '4', title: '调整晚自习时间安排', category: '管理制度', status: 'draft', summary: '建议将晚自习开始时间延后20分钟...', author: '赵雪', authorClass: '初2025级1班', authorAvatar: '/images/avatar-student-2.jpg', time: '5天前', votes: 34, comments: 12, heat: 'low' },
  { id: '5', title: '增加科学实验课频率', category: '课程活动', status: 'implemented', summary: '将科学实验课从每月1次增加到每月2次...', author: '陈晨', authorClass: '初2024级4班', authorAvatar: '/images/avatar-student-1.jpg', time: '1周前', votes: 78, comments: 25, heat: 'medium' },
  { id: '6', title: '走廊灯光节能改造', category: '设施改善', status: 'implemented', summary: '将走廊传统灯具更换为LED感应灯...', author: '李华', authorClass: '初2024级1班', authorAvatar: '/images/avatar-student-2.jpg', time: '2周前', votes: 65, comments: 20, heat: 'medium' },
  { id: '7', title: '校园垃圾分类优化', category: '校园环境', status: 'adopted', summary: '优化校园垃圾分类方案，增设分类垃圾桶...', author: '张伟', authorClass: '初2025级6班', authorAvatar: '/images/avatar-student-1.jpg', time: '3天前', votes: 95, comments: 28, heat: 'high' },
  { id: '8', title: '图书馆延长开放时间', category: '管理制度', status: 'reviewing', summary: '建议图书馆周末延长开放至晚上8点...', author: '刘洋', authorClass: '初2024级3班', authorAvatar: '/images/avatar-student-2.jpg', time: '4天前', votes: 48, comments: 15, heat: 'medium' },
  { id: '9', title: '增设校园艺术展示墙', category: '校园文化', status: 'draft', summary: '在教学楼大厅设置学生作品展示墙...', author: '孙悦', authorClass: '初2025级2班', authorAvatar: '/images/avatar-student-1.jpg', time: '6天前', votes: 42, comments: 10, heat: 'low' },
];

export const tasks: Task[] = [
  { id: '1', title: '观察记录垃圾产生高峰时段', method: '实地观察', status: 'completed', estimatedTime: '3天', description: '在操场分时段观察并记录垃圾产生量' },
  { id: '2', title: '测量现有垃圾桶容量与布局', method: '实地测量', status: 'in-progress', estimatedTime: '1天', description: '测量垃圾桶间距、容量，绘制分布图' },
  { id: '3', title: '访谈清洁阿姨了解清理频率', method: '访谈', status: 'pending', estimatedTime: '1天', description: '访谈后勤人员，了解清理时间和困难' },
  { id: '4', title: '问卷调查学生垃圾分类习惯', method: '问卷调查', status: 'pending', estimatedTime: '3天', description: '设计问卷收集同学们对垃圾分类的认知' },
];

export const aiChatHistory: ChatMessage[] = [
  { id: '1', role: 'ai', content: '你好！我是你的校园探究AI导师。告诉我你在校园里发现了什么问题，或者你对什么现象感到好奇，我来帮你设计探究任务。' },
  { id: '2', role: 'student', content: '我发现操场的垃圾桶总是很快就满了，尤其是午餐后。我想研究这个问题。' },
  { id: '3', role: 'ai', content: '很好的观察！操场垃圾管理是一个真实且有价值的探究方向。基于你的描述，我分析了可能的研究角度：\n\n1. 垃圾产生的时间分布规律\n2. 现有垃圾桶的容量和布局是否合理\n3. 学生的垃圾分类行为\n4. 与食堂午餐安排的关联\n\n你想从哪个角度切入？或者你想让我帮你生成一个综合性的探究任务？' },
  { id: '4', role: 'student', content: '帮我生成一个综合性的任务吧。' },
];

export const generatedTasks: Task[] = [
  { id: 'g1', title: '观察记录垃圾产生高峰时段', method: '实地观察', status: 'pending', estimatedTime: '3天', description: '在操场分时段观察并记录垃圾产生量，重点关注午餐后和体育课后的变化' },
  { id: 'g2', title: '测量现有垃圾桶容量与布局', method: '实地测量', status: 'pending', estimatedTime: '1天', description: '测量垃圾桶间距、容量，绘制分布图，分析是否合理' },
  { id: 'g3', title: '访谈清洁阿姨了解清理频率', method: '访谈', status: 'pending', estimatedTime: '1天', description: '访谈后勤人员，了解清理时间和困难' },
  { id: 'g4', title: '问卷调查学生垃圾分类习惯', method: '问卷调查', status: 'pending', estimatedTime: '3天', description: '设计问卷收集同学们对垃圾分类的认知和行为习惯' },
];

export const courses: Course[] = [
  { id: '1', name: '探究式学习入门', category: '探究方法', hours: 8, students: 234, difficulty: '入门', description: '了解探究式学习的基本概念和方法', coverColor: '#6B8F71' },
  { id: '2', name: '校园观察与记录', category: '校园研究', hours: 6, students: 189, difficulty: '入门', description: '学习如何在校园中进行系统观察和记录', coverColor: '#5B7FA7' },
  { id: '3', name: '问卷设计与调查', category: '数据分析', hours: 10, students: 156, difficulty: '中级', description: '掌握问卷设计技巧和调查方法', coverColor: '#D4966A' },
  { id: '4', name: '数据可视化基础', category: '数据分析', hours: 8, students: 134, difficulty: '中级', description: '学习使用图表展示数据的方法', coverColor: '#8B6F8D' },
  { id: '5', name: '如何写好提案', category: '提案写作', hours: 6, students: 198, difficulty: '入门', description: '从问题发现到方案撰写的完整指导', coverColor: '#C4A95A' },
  { id: '6', name: 'AI辅助探究指南', category: 'AI工具', hours: 10, students: 267, difficulty: '入门', description: '如何使用AI工具辅助探究学习', coverColor: '#5C4A3A' },
  { id: '7', name: '证据收集与整理', category: '探究方法', hours: 8, students: 145, difficulty: '中级', description: '系统化收集和整理探究证据', coverColor: '#6B8F71' },
  { id: '8', name: '校园访谈技巧', category: '校园研究', hours: 6, students: 123, difficulty: '中级', description: '学习有效的访谈方法和技巧', coverColor: '#5B7FA7' },
];

export const achievements: Achievement[] = [
  { id: '1', name: '探究新星', icon: '🌟', condition: '完成第一个探究任务', unlocked: true, unlockedAt: '2025-04-20' },
  { id: '2', name: '提案先锋', icon: '📝', condition: '提交第一份提案', unlocked: true, unlockedAt: '2025-04-25' },
  { id: '3', name: '采纳达人', icon: '✅', condition: '提案被采纳', unlocked: true, unlockedAt: '2025-05-01' },
  { id: '4', name: '热度之星', icon: '🔥', condition: '提案获得100+投票', unlocked: false },
  { id: '5', name: '协作能手', icon: '🤝', condition: '参与3次团队探究', unlocked: true, unlockedAt: '2025-05-05' },
  { id: '6', name: '数据专家', icon: '📊', condition: '收集50+条数据', unlocked: true, unlockedAt: '2025-05-08' },
  { id: '7', name: '校园改变者', icon: '🏆', condition: '提案成功实施', unlocked: false },
  { id: '8', name: '探究大师', icon: '💎', condition: '完成10个探究任务', unlocked: false },
];

export const timelineEvents: TimelineEvent[] = [
  { id: '1', date: '2025-05-10', type: 'explore', title: '完成"操场垃圾管理"探究任务', description: '通过4天的实地观察和问卷调研，完成了操场垃圾管理的探究任务' },
  { id: '2', date: '2025-05-05', type: 'proposal', title: '提交"食堂餐具摆放"提案', description: '基于探究数据，撰写了关于增加食堂餐具摆放点的提案' },
  { id: '3', date: '2025-04-28', type: 'achievement', title: '获得"探究新星"徽章', description: '完成第一个探究任务，获得探究新星徽章' },
  { id: '4', date: '2025-04-20', type: 'explore', title: '完成"图书馆座位"观察任务', description: '记录了图书馆不同时段的座位使用情况' },
  { id: '5', date: '2025-04-10', type: 'proposal', title: '提交"走廊灯光改造"提案（已采纳）', description: '关于走廊LED灯节能改造的提案获得学校采纳' },
  { id: '6', date: '2025-04-01', type: 'explore', title: '开始第一个探究任务', description: '在AI导师的引导下开始了校园探究之旅' },
];

export const speeches: Speech[] = [
  { id: '1', role: 'student', name: '张明', avatar: '/images/avatar-student-1.jpg', content: '我觉得食堂餐具摆放点太少，午餐高峰期很多同学找不到餐具。我观察了三天，发现11:45-12:00这段时间最容易出问题。', time: '10:23' },
  { id: '2', role: 'student', name: '王芳', avatar: '/images/avatar-student-2.jpg', content: '同意张明的观察。而且我发现现有摆放点设计不合理，都集中在入口处，应该分散设置到就餐区中间。', time: '10:25' },
  { id: '3', role: 'teacher', name: '王老师', avatar: '/images/avatar-teacher-1.jpg', content: '从管理角度，增加摆放点需要后勤部门配合。我建议同学们可以先做一个详细的方案，包括位置、预算和维护计划。', time: '10:28' },
  { id: '4', role: 'student', name: '李华', avatar: '/images/avatar-student-1.jpg', content: '我已经测量了几个候选位置的尺寸，也问了清洁阿姨的意见。她说如果增加摆放点，需要同步增加清洁频次。', time: '10:30' },
  { id: '5', role: 'admin', name: '德育处', avatar: '/images/avatar-admin-1.jpg', content: '感谢大家的讨论！这个提案很有价值。我们会将这个问题提交给总务处，尽快给出反馈。也请同学们继续完善方案细节。', time: '10:35' },
];

export const trackingProposals: TrackingProposal[] = [
  {
    id: '1',
    title: '食堂餐具摆放点增加',
    status: 'in-progress',
    stages: [
      { name: '已采纳', date: '5月1日', completed: true, current: false },
      { name: '方案确认', date: '5月5日', completed: true, current: false },
      { name: '资源分配', date: '5月10日', completed: true, current: false },
      { name: '施工实施', date: '5月15日', completed: false, current: true },
      { name: '验收完成', date: '--', completed: false, current: false },
    ],
    feedbacks: [
      { time: '5月15日', role: '管理者', name: '总务处', content: '餐具摆放点已开始安装，预计3天完成。选择了3个候选位置中的2个进行试点。' },
      { time: '5月12日', role: '学生', name: '张明', content: '看到学校在安装了，很开心！新位置选得不错，就在我们教室附近。' },
      { time: '5月10日', role: '管理者', name: '总务处', content: '预算已审批，材料已采购。计划安装2个新的餐具摆放柜。' },
      { time: '5月5日', role: '教师', name: '王老师', content: '方案确认通过。细节需要微调，摆放高度建议降低到1.2米。' },
    ],
  },
  {
    id: '2',
    title: '走廊灯光节能改造',
    status: 'completed',
    stages: [
      { name: '已采纳', date: '4月10日', completed: true, current: false },
      { name: '方案确认', date: '4月15日', completed: true, current: false },
      { name: '资源分配', date: '4月20日', completed: true, current: false },
      { name: '施工实施', date: '4月25日', completed: true, current: false },
      { name: '验收完成', date: '5月1日', completed: true, current: false },
    ],
    feedbacks: [
      { time: '5月1日', role: '管理者', name: '总务处', content: '走廊LED灯改造已完成验收。共更换了156盏灯具，预计每年节省电费约8000元。' },
      { time: '4月28日', role: '学生', name: '李华', content: '新灯很亮！而且自动感应很智能，没人时自动变暗。' },
    ],
  },
];

export const weeklyActivityData = [
  { day: '周一', tasks: 12, proposals: 5, records: 18, comments: 8 },
  { day: '周二', tasks: 15, proposals: 3, records: 22, comments: 12 },
  { day: '周三', tasks: 8, proposals: 7, records: 15, comments: 20 },
  { day: '周四', tasks: 20, proposals: 4, records: 25, comments: 15 },
  { day: '周五', tasks: 18, proposals: 6, records: 20, comments: 18 },
  { day: '周六', tasks: 5, proposals: 2, records: 8, comments: 5 },
  { day: '周日', tasks: 3, proposals: 1, records: 5, comments: 3 },
];

export const evidenceData = [
  { id: '1', title: '午餐后垃圾量是其他时段的3倍', source: '实地观察', stars: 5, status: 'verified' },
  { id: '2', title: '85%的学生表示垃圾桶经常满', source: '问卷调查', stars: 4, status: 'verified' },
  { id: '3', title: '清洁阿姨每天清理3次仍不够', source: '访谈', stars: 5, status: 'verified' },
  { id: '4', title: '食品包装占垃圾总量45%', source: '分类统计', stars: 4, status: 'verified' },
  { id: '5', title: '现有垃圾桶间距平均25米', source: '实地测量', stars: 3, status: 'pending' },
];

export const timeDistributionData = [
  { time: '早操', amount: 8 },
  { time: '课间', amount: 15 },
  { time: '午餐后', amount: 35 },
  { time: '放学后', amount: 18 },
];

export const wasteTypeData = [
  { name: '食品包装', value: 45 },
  { name: '饮料瓶', value: 25 },
  { name: '纸巾', value: 20 },
  { name: '其他', value: 10 },
];

export const radarData = [
  { subject: '观察发现力', score: 85, fullMark: 100 },
  { subject: '数据收集力', score: 72, fullMark: 100 },
  { subject: '分析思考力', score: 78, fullMark: 100 },
  { subject: '提案表达力', score: 80, fullMark: 100 },
  { subject: '协作沟通力', score: 70, fullMark: 100 },
  { subject: '实践行动力', score: 88, fullMark: 100 },
];
