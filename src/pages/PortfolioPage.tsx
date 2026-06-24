import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, FileText, Award, TrendingUp, BookOpen } from 'lucide-react';
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer
} from 'recharts';
import { timelineEvents, achievements, radarData } from '@/data/mockData';

const tabs = [
  { key: 'timeline', label: '探究时间线', icon: Clock },
  { key: 'radar', label: '能力画像', icon: TrendingUp },
  { key: 'achievements', label: '成就徽章', icon: Award },
];

const typeConfig: Record<string, { color: string; label: string; icon: typeof Clock }> = {
  explore: { color: '#6B8F71', label: '探究', icon: BookOpen },
  proposal: { color: '#5B7FA7', label: '提案', icon: FileText },
  achievement: { color: '#8B6F8D', label: '成就', icon: Award },
};

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState('timeline');

  return (
    <div>
      <div className="text-xs text-[#9B9B9B] mb-2">成长档案中心 &gt; <span className="text-[#5C4A3A]">我的成长档案</span></div>

      {/* Profile card */}
      <div className="bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] p-6 mb-6">
        <div className="flex flex-col md:flex-row items-start gap-6">
          <div className="relative">
            <img src="/images/avatar-student-1.jpg" alt="头像" className="w-24 h-24 rounded-xl object-cover" />
            <div className="absolute -bottom-2 -right-2 bg-[#8B6F8D] text-[#FDFBF9] text-[10px] px-2 py-0.5 rounded-full font-semibold">
              Lv.3
            </div>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="font-serif-sc text-2xl font-semibold text-[#5C4A3A]">张明</h2>
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#8B6F8D]/15 text-[#8B6F8D]">探究达人</span>
            </div>
            <p className="text-sm text-[#9B9B9B] mb-4">初2025级3班 · 2025年4月加入</p>
            <div className="grid grid-cols-4 gap-4">
              {[
                { num: '12', label: '探究任务' },
                { num: '3', label: '完成提案' },
                { num: '156', label: '获得积分' },
                { num: 'Lv.3', label: '成长等级' },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-xl font-bold text-[#5C4A3A]">{s.num}</div>
                  <div className="text-xs text-[#9B9B9B]">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm transition-colors ${
              activeTab === tab.key ? 'bg-[#5C4A3A] text-[#FDFBF9]' : 'bg-[#F5F0EB] text-[#9B9B9B] hover:text-[#5C4A3A]'
            }`}
          >
            <tab.icon className="w-4 h-4" /> {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'timeline' && (
        <div className="relative pl-8">
          <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-[#D4C5B0]" />
          {timelineEvents.map((event, i) => {
            const config = typeConfig[event.type];
            const EventIcon = config.icon;
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative mb-6"
              >
                <div
                  className="absolute left-[-22px] w-5 h-5 rounded-full border-2 border-[#FDFBF9] flex items-center justify-center z-10"
                  style={{ backgroundColor: config.color }}
                >
                  <EventIcon className="w-2.5 h-2.5 text-white" />
                </div>
                <div className="bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-[#9B9B9B]">{event.date}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded text-white" style={{ backgroundColor: config.color }}>{config.label}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-[#5C4A3A] mb-1">{event.title}</h4>
                  <p className="text-xs text-[#9B9B9B] leading-relaxed">{event.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {activeTab === 'radar' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] p-6">
            <h3 className="font-semibold text-[#5C4A3A] mb-4">能力画像</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#D4C5B0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: '#5C4A3A' }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10, fill: '#9B9B9B' }} />
                  <Radar name="能力值" dataKey="score" stroke="#6B8F71" fill="#6B8F71" fillOpacity={0.3} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] p-6">
            <h3 className="font-semibold text-[#5C4A3A] mb-4">能力详解</h3>
            <div className="space-y-4">
              {[
                { name: '观察发现力', score: 85, comment: '你能敏锐地发现校园中的问题' },
                { name: '数据收集力', score: 72, comment: '数据收集方法多样，样本量可再增加' },
                { name: '分析思考力', score: 78, comment: '分析有逻辑，建议多使用对比分析' },
                { name: '提案表达力', score: 80, comment: '提案表达清晰，结构完整' },
                { name: '协作沟通力', score: 70, comment: '积极参与讨论，可主动发起更多协作' },
                { name: '实践行动力', score: 88, comment: '执行力强，多次推动提案实施' },
              ].map((item) => (
                <div key={item.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-[#5C4A3A]">{item.name}</span>
                    <span className="text-sm font-semibold text-[#5C4A3A]">{item.score}</span>
                  </div>
                  <div className="h-2 bg-[#F5F0EB] rounded-full overflow-hidden mb-1">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${item.score}%` }} transition={{ duration: 1 }} className="h-full bg-[#6B8F71] rounded-full" />
                  </div>
                  <p className="text-xs text-[#9B9B9B]">{item.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'achievements' && (
        <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
          {achievements.map((ach, i) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className={`text-center p-3 rounded-xl border ${
                ach.unlocked ? 'bg-[#FDFBF9] border-[#D4C5B0]' : 'bg-[#F5F0EB] border-[#D4C5B0]/50 opacity-50'
              }`}
              title={`${ach.name} · ${ach.condition}`}
            >
              <div className="text-3xl mb-2">{ach.icon}</div>
              <div className="text-xs text-[#5C4A3A] font-medium mb-1">{ach.name}</div>
              <div className="text-[9px] text-[#9B9B9B]">{ach.unlocked ? ach.unlockedAt : '未解锁'}</div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
