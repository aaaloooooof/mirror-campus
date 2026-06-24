import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Eye, Search, FileEdit, Building2, RefreshCw, ArrowRight,
  Compass, FileText, BookOpen, Map, Brain, BarChart3,
  Edit3, MessageSquare, TrendingUp, Users, ChevronRight, ShieldCheck, School
} from 'lucide-react';
import { weeklyActivityData } from '@/data/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useState } from 'react';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const loopSteps = [
  { num: '1', icon: Eye, name: '看见问题', desc: '发现问题的线索', color: '#D4966A' },
  { num: '2', icon: Search, name: '研究问题', desc: '生成任务收集数据', color: '#5B7FA7' },
  { num: '3', icon: FileEdit, name: '提出方案', desc: '撰写提案提交审核', color: '#6B8F71' },
  { num: '4', icon: Building2, name: '改变校园', desc: '学校审核实施改进', color: '#8B6F8D' },
  { num: '5', icon: RefreshCw, name: '继续追踪', desc: '持续观察记录变化', color: '#C4A95A' },
];

const centers = [
  {
    title: '校园探究中心', icon: Compass, color: '#6B8F71', borderColor: 'border-t-[#6B8F71]',
    desc: '在校园学习地图中发现真实问题，借助AI导师生成探究任务，收集数据、分析证据，培养你的研究思维。',
    stats: { n1: '15', l1: '个场景', n2: '86', l2: '个任务' },
    links: [
      { label: '校园学习地图', href: '/explore/map', icon: Map },
      { label: 'AI探究任务生成', href: '/explore/ai-task', icon: Brain },
      { label: '数据分析工作台', href: '/explore/analysis', icon: BarChart3 },
    ],
    btnText: '进入探究中心', btnHref: '/explore/map',
  },
  {
    title: '学生提案中心', icon: FileText, color: '#5B7FA7', borderColor: 'border-t-[#5B7FA7]',
    desc: '用探究数据支持你的校园改进建议，从撰写提案到参与议事，让你的声音被听到。',
    stats: { n1: '127', l1: '份提案', n2: '32', l2: '份已采纳' },
    links: [
      { label: '发起新提案', href: '/proposal/edit', icon: Edit3 },
      { label: '我的提案', href: '/proposal/center', icon: FileText },
      { label: '校园议事厅', href: '/proposal/council', icon: MessageSquare },
    ],
    btnText: '进入提案中心', btnHref: '/proposal/center',
  },
  {
    title: '成长档案中心', icon: BookOpen, color: '#8B6F8D', borderColor: 'border-t-[#8B6F8D]',
    desc: '记录你的探究成长轨迹，从第一次观察到提案被采纳，每一步都值得被记住。',
    stats: { n1: '86', l1: '份档案', n2: '12', l2: '项成就' },
    links: [
      { label: '我的成长档案', href: '/portfolio', icon: BookOpen },
      { label: '探究时间线', href: '/portfolio', icon: TrendingUp },
      { label: '课程资源', href: '/curriculum', icon: BookOpen },
    ],
    btnText: '进入档案中心', btnHref: '/portfolio',
  },
];

const roleViews = [
  {
    key: 'student', label: '学生视角', icon: Users, color: '#6B8F71',
    items: ['在校园学习地图中发现真实问题', '借助AI导师生成个性化探究任务', '收集数据、分析证据、撰写提案', '参与校园议事，追踪改变效果', '积累探究积分，形成成长档案'],
    stat: '234名学生已参与', preview: '/explore/map',
  },
  {
    key: 'teacher', label: '教师视角', icon: ShieldCheck, color: '#5B7FA7',
    items: ['审核学生提交的探究提案', '为学生探究提供指导和反馈', '参与校园议事厅讨论', '追踪提案实施进度', '评估学生探究学习成果'],
    stat: '18名教师已参与', preview: '/proposal/review',
  },
  {
    key: 'admin', label: '管理者视角', icon: Building2, color: '#8B6F8D',
    items: ['查看平台整体数据和趋势', '审批已通过审核的提案', '协调各部门推进提案实施', '发布学校反馈和追踪报告', '优化校园治理流程'],
    stat: '已实施32项提案', preview: '/proposal/tracking',
  },
];

const recentActivities = [
  { type: 'proposal', status: 'adopted', statusColor: '#6B8F71', time: '2小时前', title: '食堂餐具增加摆放点', summary: '关于增加食堂餐具摆放点的提案已通过审核...', author: '张明', class: '初2025级3班', avatar: '/images/avatar-student-1.jpg' },
  { type: 'task', status: 'new', statusColor: '#6B8F71', time: '5小时前', title: '操场噪音测量任务', summary: '测量不同时间段的操场噪音水平...', author: 'AI生成', class: '操场场景', avatar: '' },
  { type: 'track', status: 'implemented', statusColor: '#D4966A', time: '1天前', title: '走廊灯光节能改造', summary: '走廊LED灯改造已完成安装，预计每年节省电费8000元...', author: '李华', class: '初2024级1班', avatar: '/images/avatar-student-2.jpg' },
  { type: 'proposal', status: 'reviewing', statusColor: '#C4A95A', time: '1天前', title: '每层设置图书角', summary: '建议在每层教学楼走廊设置小型图书角...', author: '王芳', class: '初2025级5班', avatar: '/images/avatar-student-2.jpg' },
];

export default function HomePage() {
  const [activeRole, setActiveRole] = useState(0);
  const activeRoleData = roleViews[activeRole];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative h-[500px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/campus-aerial.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#5C4A3A]/85 to-[#5C4A3A]/30" />
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-12 flex items-center">
          <div className="flex-1">
            <motion.h1
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-serif-sc text-3xl md:text-4xl font-semibold text-[#FDFBF9] leading-tight"
              style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}
            >
              看见你的校园，<br />
              <span className="text-[#D4966A]">改变</span>你的校园
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-4 text-[#D4C5B0] text-base max-w-md"
            >
              镜像校园平台 - 让每一次探究，都成为改变校园的力量
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-8 flex gap-4"
            >
              <Link
                to="/explore/map"
                className="inline-flex items-center gap-2 bg-[#D4966A] text-[#FDFBF9] px-6 py-3 rounded-lg font-medium hover:bg-[#C4875C] transition-colors"
              >
                开始探究 <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/proposal/center"
                className="inline-flex items-center gap-2 border border-[#FDFBF9] text-[#FDFBF9] px-6 py-3 rounded-lg font-medium hover:bg-[#FDFBF9]/10 transition-colors"
              >
                查看提案
              </Link>
            </motion.div>
          </div>
          {/* Data preview card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="hidden lg:block w-72 bg-[#FDFBF9]/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl"
          >
            <h4 className="font-serif-sc text-lg font-semibold text-[#5C4A3A] mb-4">我的概况</h4>
            <div className="space-y-3">
              {[
                { label: '活跃探究任务', value: '12', color: '#6B8F71' },
                { label: '进行中提案', value: '5', color: '#5B7FA7' },
                { label: '我的积分', value: '156', color: '#8B6F8D' },
                { label: '本周贡献', value: '3次调研', color: '#D4966A' },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-[#5C4A3A]">{item.label}</span>
                  </div>
                  <span className="text-lg font-bold text-[#5C4A3A]">{item.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-[#D4C5B0] flex gap-2">
              {[
                { href: '/explore/map', icon: Map },
                { href: '/proposal/center', icon: FileText },
                { href: '/portfolio', icon: BookOpen },
              ].map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="w-10 h-10 bg-[#F5F0EB] rounded-lg flex items-center justify-center hover:bg-[#D4C5B0] transition-colors"
                >
                  <item.icon className="w-4 h-4 text-[#5C4A3A]" />
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Loop Flow Section */}
      <section className="bg-[#FDFBF9] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeInUp} custom={0}
            className="font-serif-sc text-2xl font-semibold text-[#5C4A3A] text-center mb-12"
          >
            从看见到改变，每一步都算数
          </motion.h2>
          <div className="flex flex-wrap justify-center items-start gap-4 lg:gap-6">
            {loopSteps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="flex items-center gap-4"
              >
                <div className="text-center cursor-pointer group">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 transition-transform group-hover:scale-110 shadow-md"
                    style={{ backgroundColor: step.color }}
                  >
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-xs text-[#9B9B9B] mb-0.5">Step {step.num}</div>
                  <div className="text-base font-semibold text-[#5C4A3A]">{step.name}</div>
                  <div className="text-xs text-[#9B9B9B] mt-0.5">{step.desc}</div>
                </div>
                {i < loopSteps.length - 1 && (
                  <ArrowRight className="w-5 h-5 text-[#D4C5B0] hidden lg:block mt-[-20px]" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Centers Section */}
      <section className="bg-[#F5F0EB] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeInUp} custom={0}
            className="font-serif-sc text-2xl font-semibold text-[#5C4A3A] text-center mb-8"
          >
            三大中心，一路成长
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-6">
            {centers.map((center, i) => (
              <motion.div
                key={center.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
                className={`bg-[#FDFBF9] rounded-2xl p-8 border-t-4 ${center.borderColor} shadow-sm hover:shadow-lg transition-all hover:-translate-y-1`}
              >
                <div className="w-14 h-14 rounded-xl bg-[#F5F0EB] flex items-center justify-center mb-4">
                  <center.icon className="w-7 h-7" style={{ color: center.color }} />
                </div>
                <h3 className="font-serif-sc text-xl font-semibold text-[#5C4A3A] mb-2">{center.title}</h3>
                <p className="text-sm text-[#9B9B9B] mb-4 leading-relaxed">{center.desc}</p>
                <div className="flex gap-6 mb-4">
                  <div>
                    <div className="text-2xl font-bold" style={{ color: center.color }}>{center.stats.n1}</div>
                    <div className="text-xs text-[#9B9B9B]">{center.stats.l1}</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold" style={{ color: center.color }}>{center.stats.n2}</div>
                    <div className="text-xs text-[#9B9B9B]">{center.stats.l2}</div>
                  </div>
                </div>
                <div className="space-y-1 mb-5">
                  {center.links.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      className="flex items-center gap-2 py-2 px-3 rounded-lg text-sm text-[#5C4A3A] hover:bg-[#F5F0EB] transition-colors group"
                    >
                      <link.icon className="w-4 h-4" style={{ color: center.color }} />
                      {link.label}
                      <ChevronRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  ))}
                </div>
                <Link
                  to={center.btnHref}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white transition-colors hover:opacity-90"
                  style={{ backgroundColor: center.color }}
                >
                  {center.btnText} <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Dashboard Section */}
      <section className="bg-[#FDFBF9] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <motion.h2
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeInUp} custom={0}
              className="font-serif-sc text-2xl font-semibold text-[#5C4A3A]"
            >
              平台数据一览
            </motion.h2>
            <span className="text-sm text-[#A08B6D] cursor-pointer hover:underline">查看详情 &rarr;</span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { num: '346', label: '活跃用户', change: '+12%', up: true },
              { num: '127', label: '总提案数', change: '+8本周', up: true },
              { num: '89', label: '已完成探究', change: '+15本周', up: true },
              { num: '32', label: '已采纳提案', change: '+3本月', up: true },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#F5F0EB] rounded-xl p-6 hover:scale-[1.02] transition-transform"
              >
                <div className="text-3xl lg:text-4xl font-bold text-[#5C4A3A] mb-1">{item.num}</div>
                <div className="text-sm text-[#9B9B9B]">{item.label}</div>
                <div className="text-xs text-[#6B8F71] mt-1 flex items-center gap-1">
                  {item.up ? '↑' : '↓'} {item.change}
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] p-6"
          >
            <h4 className="font-serif-sc text-lg font-semibold text-[#5C4A3A] mb-4">近7天活动趋势</h4>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyActivityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#D4C5B0" />
                  <XAxis dataKey="day" stroke="#9B9B9B" fontSize={12} />
                  <YAxis stroke="#9B9B9B" fontSize={12} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#FDFBF9', border: '1px solid #D4C5B0', borderRadius: '8px' }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="tasks" name="任务创建" stroke="#6B8F71" strokeWidth={2} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="proposals" name="提案提交" stroke="#5B7FA7" strokeWidth={2} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="records" name="数据记录" stroke="#8B6F8D" strokeWidth={2} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="comments" name="评论互动" stroke="#D4966A" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Latest Activity Section */}
      <section className="bg-[#F5F0EB] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <motion.h2
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeInUp} custom={0}
              className="font-serif-sc text-2xl font-semibold text-[#5C4A3A]"
            >
              最新动态
            </motion.h2>
            <span className="text-sm text-[#A08B6D] cursor-pointer hover:underline">更多 &rarr;</span>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {recentActivities.map((activity, i) => {
              const typeColors: Record<string, string> = { proposal: '#5B7FA7', task: '#6B8F71', track: '#D4966A' };
              const statusLabels: Record<string, string> = { adopted: '已采纳', new: '新任务', implemented: '已实施', reviewing: '审核中' };
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-[#FDFBF9] rounded-xl p-5 border-l-4 hover:shadow-md transition-all hover:translate-x-0.5 cursor-pointer"
                  style={{ borderLeftColor: typeColors[activity.type] }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium text-white" style={{ backgroundColor: activity.statusColor }}>
                      {statusLabels[activity.status]}
                    </span>
                    <span className="text-xs text-[#9B9B9B]">· {activity.time}</span>
                  </div>
                  <h4 className="text-base font-semibold text-[#5C4A3A] mb-1 line-clamp-1">{activity.title}</h4>
                  <p className="text-sm text-[#9B9B9B] mb-3 line-clamp-2">{activity.summary}</p>
                  <div className="flex items-center gap-2">
                    {activity.avatar ? (
                      <img src={activity.avatar} alt="" className="w-6 h-6 rounded object-cover" />
                    ) : (
                      <Brain className="w-5 h-5 text-[#5C4A3A]" />
                    )}
                    <span className="text-xs text-[#9B9B9B]">{activity.author} · {activity.class}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Role Perspective Section */}
      <section className="bg-[#FDFBF9] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeInUp} custom={0}
            className="font-serif-sc text-2xl font-semibold text-[#5C4A3A] text-center mb-8"
          >
            不同角色，共同改变校园
          </motion.h2>
          {/* Role tabs */}
          <div className="flex justify-center gap-3 mb-8">
            {roleViews.map((role, i) => (
              <button
                key={role.key}
                onClick={() => setActiveRole(i)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeRole === i
                    ? 'bg-[#5C4A3A] text-[#FDFBF9]'
                    : 'bg-transparent text-[#9B9B9B] hover:text-[#5C4A3A]'
                }`}
              >
                {role.label}
              </button>
            ))}
          </div>
          {/* Role content */}
          <motion.div
            key={activeRole}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-[#F5F0EB] rounded-2xl p-8 lg:p-10"
          >
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="lg:w-2/5">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: activeRoleData.color }}>
                    <activeRoleData.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#5C4A3A]">{activeRoleData.label.replace('视角', '')}</h3>
                    <p className="text-sm text-[#9B9B9B]">{activeRoleData.stat}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {activeRoleData.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center mt-0.5 shrink-0" style={{ backgroundColor: activeRoleData.color + '20' }}>
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: activeRoleData.color }} />
                      </div>
                      <span className="text-sm text-[#5C4A3A]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:w-3/5">
                <Link
                  to={activeRoleData.preview}
                  className="block bg-[#FDFBF9] rounded-xl p-6 shadow-sm hover:shadow-md transition-all hover:scale-[1.01]"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-[#9B9B9B]">
                      {activeRole === 0 ? '校园学习地图' : activeRole === 1 ? '教师审核工作台' : '实施追踪看板'}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#A08B6D]" />
                  </div>
                  <div className="bg-[#F5F0EB] rounded-lg h-40 flex items-center justify-center">
                    <activeRoleData.icon className="w-16 h-16 opacity-20" style={{ color: activeRoleData.color }} />
                  </div>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA & Footer */}
      <section className="bg-[#5C4A3A] py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="font-serif-sc text-2xl md:text-3xl font-semibold text-[#FDFBF9] mb-4">
            准备好改变你的校园了吗？
          </h2>
          <p className="text-[#D4C5B0] mb-8 max-w-lg mx-auto">
            加入镜像校园平台，让每一次探究都成为改变的力量
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/explore/map" className="bg-[#D4966A] text-[#FDFBF9] px-8 py-3 rounded-lg font-medium hover:bg-[#C4875C] transition-colors">
              开始我的探究
            </Link>
            <Link to="/curriculum" className="border border-[#D4C5B0] text-[#D4C5B0] px-8 py-3 rounded-lg font-medium hover:bg-[#FDFBF9]/10 transition-colors">
              了解更多
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#F5F0EB] py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-md bg-[#5C4A3A] flex items-center justify-center">
                <School className="w-4 h-4 text-[#FDFBF9]" />
              </div>
              <span className="font-serif-sc font-semibold text-[#5C4A3A]">镜像校园平台</span>
            </div>
            <p className="text-xs text-[#9B9B9B] mt-1">&copy; 2025</p>
          </div>
          {[
            { title: '校园探究中心', links: [{ l: '校园学习地图', h: '/explore/map' }, { l: 'AI探究任务', h: '/explore/ai-task' }, { l: '数据分析看板', h: '/explore/analysis' }, { l: '校本课程库', h: '/curriculum' }] },
            { title: '学生提案中心', links: [{ l: '发起提案', h: '/proposal/edit' }, { l: '我的提案', h: '/proposal/center' }, { l: '校园议事厅', h: '/proposal/council' }, { l: '实施追踪', h: '/proposal/tracking' }] },
            { title: '成长档案中心', links: [{ l: '我的档案', h: '/portfolio' }, { l: '时间线', h: '/portfolio' }, { l: '成长画像', h: '/portfolio' }, { l: '课程资源', h: '/curriculum' }] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-[#5C4A3A] mb-3">{col.title}</h4>
              <div className="space-y-2">
                {col.links.map((link) => (
                  <Link key={link.h + link.l} to={link.h} className="block text-sm text-[#9B9B9B] hover:text-[#5C4A3A] transition-colors">
                    {link.l}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}
