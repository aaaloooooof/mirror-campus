import { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Sparkles, BarChart3, PieChart, TrendingUp, ClipboardList } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart as RePieChart, Pie, Cell, Legend, LineChart, Line
} from 'recharts';
import { evidenceData, timeDistributionData, wasteTypeData } from '@/data/mockData';

const COLORS = ['#6B8F71', '#5B7FA7', '#D4966A', '#D4C5B0'];

const tabs = [
  { key: 'time', label: '时段分布', icon: BarChart3 },
  { key: 'type', label: '类型分布', icon: PieChart },
  { key: 'trend', label: '趋势对比', icon: TrendingUp },
  { key: 'evidence', label: '证据列表', icon: ClipboardList },
];

const trendData = [
  { day: '周一', thisWeek: 18, lastWeek: 15 },
  { day: '周二', thisWeek: 22, lastWeek: 18 },
  { day: '周三', thisWeek: 35, lastWeek: 28 },
  { day: '周四', thisWeek: 20, lastWeek: 22 },
  { day: '周五', thisWeek: 32, lastWeek: 25 },
  { day: '周六', thisWeek: 12, lastWeek: 10 },
  { day: '周日', thisWeek: 8, lastWeek: 7 },
];

const aiInsights = [
  '数据发现1: 午餐后垃圾量是其他时段的3.2倍，建议重点优化午餐时段的管理',
  '数据发现2: 食品包装占垃圾总量的45%，建议从源头减少包装使用',
  '证据充分度: 当前证据已足够支持提案撰写，建议开始撰写提案',
];

export default function AnalysisPage() {
  const [activeTab, setActiveTab] = useState('time');

  return (
    <div>
      <div className="text-xs text-[#9B9B9B] mb-2">校园探究中心 &gt; <span className="text-[#5C4A3A]">数据与证据分析</span></div>
      <h2 className="font-serif-sc text-2xl font-semibold text-[#5C4A3A] mb-1">数据与证据分析</h2>
      <p className="text-xs text-[#9B9B9B] mb-6">操场垃圾管理探究 · 数据分析</p>

      {/* Data overview */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { num: '156', label: '收集数据量', detail: '问卷87条+观察48条+访谈21条' },
          { num: '12', label: '有效证据', detail: '经AI验证有效' },
          { num: '75%', label: '分析完成度', detail: '进度条展示' },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-[#FDFBF9] rounded-xl p-5 border border-[#D4C5B0]"
          >
            <div className="text-2xl font-bold text-[#5C4A3A] mb-1">{item.num}</div>
            <div className="text-sm text-[#9B9B9B]">{item.label}</div>
            <div className="text-[10px] text-[#A08B6D] mt-1">{item.detail}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chart area */}
        <div className="lg:col-span-2 bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] p-5">
          {/* Tabs */}
          <div className="flex gap-1 mb-4">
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

          {activeTab === 'time' && (
            <div>
              <h4 className="text-sm font-semibold text-[#5C4A3A] mb-3">垃圾产生时段分布（kg）</h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={timeDistributionData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#D4C5B0" />
                    <XAxis dataKey="time" stroke="#9B9B9B" fontSize={12} />
                    <YAxis stroke="#9B9B9B" fontSize={12} />
                    <Tooltip contentStyle={{ backgroundColor: '#FDFBF9', border: '1px solid #D4C5B0', borderRadius: '8px' }} />
                    <Bar dataKey="amount" fill="#6B8F71" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs text-[#D4966A] bg-[#D4966A]/10 px-3 py-2 rounded-lg">
                <Sparkles className="w-4 h-4" /> AI标注: 午餐后为垃圾高峰时段（35kg）
              </div>
            </div>
          )}

          {activeTab === 'type' && (
            <div>
              <h4 className="text-sm font-semibold text-[#5C4A3A] mb-3">垃圾类型分布</h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RePieChart>
                    <Pie data={wasteTypeData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" label>
                      {wasteTypeData.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#FDFBF9', border: '1px solid #D4C5B0', borderRadius: '8px' }} />
                    <Legend />
                  </RePieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {activeTab === 'trend' && (
            <div>
              <h4 className="text-sm font-semibold text-[#5C4A3A] mb-3">本周 vs 上周垃圾量趋势</h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#D4C5B0" />
                    <XAxis dataKey="day" stroke="#9B9B9B" fontSize={12} />
                    <YAxis stroke="#9B9B9B" fontSize={12} />
                    <Tooltip contentStyle={{ backgroundColor: '#FDFBF9', border: '1px solid #D4C5B0', borderRadius: '8px' }} />
                    <Legend />
                    <Line type="monotone" dataKey="thisWeek" name="本周" stroke="#6B8F71" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="lastWeek" name="上周" stroke="#D4C5B0" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {activeTab === 'evidence' && (
            <div>
              <h4 className="text-sm font-semibold text-[#5C4A3A] mb-3">证据列表</h4>
              <div className="space-y-2">
                {evidenceData.map((e, i) => (
                  <div key={e.id} className="flex items-center gap-3 p-3 bg-[#F5F0EB] rounded-lg">
                    <span className="text-xs font-mono text-[#9B9B9B]">#{i + 1}</span>
                    <div className="flex-1">
                      <div className="text-sm text-[#5C4A3A]">{e.title}</div>
                      <div className="text-xs text-[#9B9B9B]">{e.source}</div>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <div key={j} className={`w-3 h-3 rounded-full ${j < e.stars ? 'bg-[#C4A95A]' : 'bg-[#D4C5B0]'}`} />
                      ))}
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${e.status === 'verified' ? 'bg-[#6B8F71] text-white' : 'bg-[#C4A95A] text-white'}`}>
                      {e.status === 'verified' ? '已验证' : '待验证'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* AI Insights panel */}
        <div className="bg-[#FDFBF9] rounded-xl border-l-4 border-[#5C4A3A] p-5">
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-5 h-5 text-[#D4966A]" />
            <h3 className="font-semibold text-[#5C4A3A]">AI洞察</h3>
          </div>
          <div className="space-y-3 mb-6">
            {aiInsights.map((insight, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.15 }}
                className="flex gap-2"
              >
                <Brain className="w-4 h-4 text-[#D4966A] shrink-0 mt-0.5" />
                <p className="text-xs text-[#5C4A3A] leading-relaxed">{insight}</p>
              </motion.div>
            ))}
          </div>
          <button className="w-full bg-[#5C4A3A] text-[#FDFBF9] py-2.5 rounded-lg text-sm font-medium hover:bg-[#4A3D30] transition-colors">
            生成探究报告
          </button>
        </div>
      </div>
    </div>
  );
}
