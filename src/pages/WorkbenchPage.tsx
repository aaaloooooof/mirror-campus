import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2, Clock, Circle, ClipboardList, FileText, BarChart3,
  Plus, Brain, Send, X, Trash2
} from 'lucide-react';
import { tasks } from '@/data/mockData';

const tools = [
  { key: 'questionnaire', label: '问卷工具', icon: FileText },
  { key: 'records', label: '记录板', icon: ClipboardList },
  { key: 'analysis', label: '数据分析', icon: BarChart3 },
];

const records = [
  { id: '1', type: '观察记录', content: '12:30午餐后，操场东侧垃圾桶已装满，垃圾溢出约20cm。学生将垃圾放在桶旁。', time: '5月8日 12:35', color: '#FDFBF9' },
  { id: '2', type: '测量数据', content: '操场现有垃圾桶间距：东侧3个，间距约30米；西侧2个，间距约40米。', time: '5月8日 14:00', color: '#F5F0EB' },
  { id: '3', type: '访谈记录', content: '访谈清洁阿姨张阿姨：每天清理3次（早7点、中午12点、下午5点），午餐后最忙， sometimes清理不过来。', time: '5月9日 10:00', color: '#EDE8E2' },
];

export default function WorkbenchPage() {
  const [activeTask, setActiveTask] = useState(tasks[1]);
  const [activeTool, setActiveTool] = useState('records');
  const [chatOpen, setChatOpen] = useState(false);
  const [aiMsg, setAiMsg] = useState('');
  const [showAiTip, setShowAiTip] = useState(true);

  return (
    <div>
      <div className="text-xs text-[#9B9B9B] mb-2">校园探究中心 &gt; <span className="text-[#5C4A3A]">调研工作台</span></div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-serif-sc text-2xl font-semibold text-[#5C4A3A]">调研工作台</h2>
          <p className="text-xs text-[#9B9B9B]">操场垃圾管理探究 · {tasks.length}个任务</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="bg-[#F5F0EB] rounded-full h-2 mb-6 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '25%' }}
          transition={{ duration: 1 }}
          className="h-full bg-[#6B8F71] rounded-full"
        />
      </div>

      <div className="grid lg:grid-cols-4 gap-6" style={{ height: 'calc(100vh - 280px)' }}>
        {/* Task list */}
        <div className="bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] p-3 overflow-y-auto">
          {tasks.map((task) => {
            const statusIcon = task.status === 'completed' ? <CheckCircle2 className="w-5 h-5 text-[#6B8F71]" /> :
              task.status === 'in-progress' ? <Clock className="w-5 h-5 text-[#C4A95A]" /> :
              <Circle className="w-5 h-5 text-[#D4C5B0]" />;
            const isActive = activeTask.id === task.id;
            return (
              <button
                key={task.id}
                onClick={() => setActiveTask(task)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors mb-1 ${
                  isActive ? 'bg-[#F5F0EB] border-l-[3px] border-[#5C4A3A]' : 'hover:bg-[#F5F0EB]'
                }`}
              >
                {statusIcon}
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-[#5C4A3A] truncate">{task.title}</div>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#F5F0EB] text-[#5C4A3A]">{task.method}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Tool area */}
        <div className="lg:col-span-3 bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] flex flex-col overflow-hidden">
          {/* Tool tabs */}
          <div className="flex gap-1 p-3 border-b border-[#D4C5B0]">
            {tools.map((tool) => (
              <button
                key={tool.key}
                onClick={() => setActiveTool(tool.key)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm transition-colors ${
                  activeTool === tool.key ? 'bg-[#5C4A3A] text-[#FDFBF9]' : 'bg-[#F5F0EB] text-[#9B9B9B] hover:text-[#5C4A3A]'
                }`}
              >
                <tool.icon className="w-4 h-4" /> {tool.label}
              </button>
            ))}
          </div>

          {/* Tool content */}
          <div className="flex-1 overflow-y-auto p-4">
            {activeTool === 'questionnaire' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-[#5C4A3A]">创建问卷</h3>
                  <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#5C4A3A] text-[#FDFBF9] text-xs">
                    <Brain className="w-3 h-3" /> AI帮我生成题目
                  </button>
                </div>
                <input placeholder="问卷标题" className="w-full bg-[#F5F0EB] rounded-lg px-4 py-2.5 text-sm mb-3 outline-none" defaultValue="关于操场垃圾分类习惯的调查" />
                <div className="space-y-3">
                  {['你觉得操场垃圾桶数量够吗？', '你平时会进行垃圾分类吗？', '你认为操场哪个位置最需要增加垃圾桶？'].map((q, i) => (
                    <div key={i} className="border border-[#D4C5B0] rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-[#9B9B9B]">题目 {i + 1} · 单选题</span>
                        <button className="text-[#9B9B9B] hover:text-[#B87878]"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                      <p className="text-sm text-[#5C4A3A] mb-2">{q}</p>
                      <div className="space-y-1.5">
                        {['A. 足够', 'B. 基本够', 'C. 不够', 'D. 严重不够'].slice(0, i === 1 ? 4 : 3).map((opt) => (
                          <div key={opt} className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded-full border border-[#D4C5B0]" />
                            <span className="text-xs text-[#5C4A3A]">{opt}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <button className="mt-3 flex items-center gap-1 text-sm text-[#A08B6D] hover:text-[#5C4A3A]">
                  <Plus className="w-4 h-4" /> 添加题目
                </button>
              </div>
            )}

            {activeTool === 'records' && (
              <div>
                {showAiTip && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-[#5C4A3A] rounded-lg p-4 mb-4 flex items-start gap-3">
                    <Brain className="w-5 h-5 text-[#D4966A] shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm text-[#FDFBF9]">你记录了3天中午的垃圾量，建议也记录一下早上的数据做对比。样本量可以增加2-3个观察时段。</p>
                    </div>
                    <button onClick={() => setShowAiTip(false)} className="text-[#FDFBF9]/50 hover:text-[#FDFBF9]"><X className="w-4 h-4" /></button>
                  </motion.div>
                )}
                <div className="grid md:grid-cols-2 gap-3">
                  {records.map((r) => (
                    <div key={r.id} className="rounded-xl p-4 border border-[#D4C5B0]" style={{ backgroundColor: r.color }}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#5C4A3A] text-[#FDFBF9]">{r.type}</span>
                        <span className="text-[10px] text-[#9B9B9B]">{r.time}</span>
                      </div>
                      <p className="text-sm text-[#5C4A3A] leading-relaxed">{r.content}</p>
                    </div>
                  ))}
                </div>
                <button className="mt-4 w-full py-3 border-2 border-dashed border-[#D4C5B0] rounded-xl text-sm text-[#A08B6D] hover:border-[#A08B6D] hover:text-[#5C4A3A] transition-colors flex items-center justify-center gap-1">
                  <Plus className="w-4 h-4" /> 新建记录
                </button>
              </div>
            )}

            {activeTool === 'analysis' && (
              <div>
                <h3 className="font-semibold text-[#5C4A3A] mb-4">数据表</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#D4C5B0]">
                        {['时间', '地点', '垃圾量(kg)', '备注'].map((h) => (
                          <th key={h} className="text-left px-3 py-2 text-[#9B9B9B] font-medium">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { time: '5/8 12:30', location: '东侧', amount: 12.5, note: '午餐后' },
                        { time: '5/8 15:30', location: '西侧', amount: 8.2, note: '体育课后' },
                        { time: '5/9 12:30', location: '东侧', amount: 14.1, note: '午餐后' },
                        { time: '5/9 15:30', location: '西侧', amount: 7.8, note: '体育课后' },
                        { time: '5/10 12:30', location: '东侧', amount: 13.8, note: '午餐后' },
                      ].map((row, i) => (
                        <tr key={i} className="border-b border-[#D4C5B0]/50">
                          <td className="px-3 py-2 text-[#5C4A3A]">{row.time}</td>
                          <td className="px-3 py-2 text-[#5C4A3A]">{row.location}</td>
                          <td className="px-3 py-2 text-[#5C4A3A] font-medium">{row.amount}</td>
                          <td className="px-3 py-2 text-[#9B9B9B]">{row.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* AI Floating Button */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#5C4A3A] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-50"
      >
        <Brain className="w-6 h-6 text-[#D4966A]" />
      </button>

      {/* AI Chat Panel */}
      {chatOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-24 right-6 w-80 bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] shadow-2xl z-50 overflow-hidden"
        >
          <div className="bg-[#5C4A3A] px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="w-4 h-4 text-[#D4966A]" />
              <span className="text-sm text-[#FDFBF9] font-medium">AI助手</span>
            </div>
            <button onClick={() => setChatOpen(false)} className="text-[#FDFBF9]/60 hover:text-[#FDFBF9]"><X className="w-4 h-4" /></button>
          </div>
          <div className="h-48 overflow-y-auto p-3 space-y-3">
            <div className="flex gap-2">
              <div className="w-6 h-6 rounded bg-[#5C4A3A] flex items-center justify-center shrink-0">
                <Brain className="w-3 h-3 text-[#D4966A]" />
              </div>
              <div className="bg-[#F5F0EB] rounded-lg px-3 py-2 text-xs text-[#5C4A3A]">有什么可以帮你的吗？</div>
            </div>
          </div>
          <div className="p-3 border-t border-[#D4C5B0] flex gap-2">
            <input
              value={aiMsg}
              onChange={(e) => setAiMsg(e.target.value)}
              placeholder="问AI助手..."
              className="flex-1 bg-[#F5F0EB] rounded-lg px-3 py-1.5 text-xs outline-none"
            />
            <button className="w-7 h-7 bg-[#5C4A3A] rounded-lg flex items-center justify-center">
              <Send className="w-3 h-3 text-[#FDFBF9]" />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
