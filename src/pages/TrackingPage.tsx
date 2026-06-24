import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Clock, ChevronDown, ChevronUp, MessageSquare, User } from 'lucide-react';
import { trackingProposals } from '@/data/mockData';

const filters = [
  { key: 'all', label: '全部', count: 32 },
  { key: 'in-progress', label: '进行中', count: 18 },
  { key: 'completed', label: '已完成', count: 14 },
];

export default function TrackingPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [expandedId, setExpandedId] = useState<string | null>('1');

  const filtered = trackingProposals.filter((p) => activeFilter === 'all' || p.status === activeFilter);

  return (
    <div>
      <div className="text-xs text-[#9B9B9B] mb-2">学生提案中心 &gt; <span className="text-[#5C4A3A]">学校反馈与实施追踪</span></div>
      <h2 className="font-serif-sc text-2xl font-semibold text-[#5C4A3A] mb-6">学校反馈与实施追踪</h2>

      {/* Filters */}
      <div className="flex gap-2 mb-6">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setActiveFilter(f.key)}
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${
              activeFilter === f.key ? 'bg-[#5C4A3A] text-[#FDFBF9]' : 'bg-[#F5F0EB] text-[#9B9B9B] hover:text-[#5C4A3A]'
            }`}
          >
            {f.label} ({f.count})
          </button>
        ))}
      </div>

      {/* Tracking cards */}
      <div className="space-y-4">
        {filtered.map((proposal, i) => {
          const isExpanded = expandedId === proposal.id;
          const completedCount = proposal.stages.filter((s) => s.completed).length;
          const progress = (completedCount / proposal.stages.length) * 100;
          return (
            <motion.div
              key={proposal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] p-5"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif-sc text-lg font-semibold text-[#5C4A3A]">{proposal.title}</h3>
                <span className={`px-2 py-0.5 rounded text-xs text-white ${proposal.status === 'completed' ? 'bg-[#6B8F71]' : 'bg-[#C4A95A]'}`}>
                  {proposal.status === 'completed' ? '已完成' : '进行中'}
                </span>
              </div>

              {/* Timeline */}
              <div className="flex items-center gap-1 mb-4">
                {proposal.stages.map((stage, idx) => (
                  <div key={idx} className="flex-1 flex items-center">
                    <div className="flex flex-col items-center flex-1">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        stage.completed ? 'bg-[#6B8F71] text-white' : stage.current ? 'bg-[#C4A95A] text-white ring-2 ring-[#C4A95A] ring-offset-2' : 'bg-[#D4C5B0] text-[#9B9B9B]'
                      }`}>
                        {stage.completed ? <Check className="w-4 h-4" /> : stage.current ? <Clock className="w-4 h-4" /> : <span className="text-xs">{idx + 1}</span>}
                      </div>
                      <span className="text-[10px] text-[#5C4A3A] mt-1 text-center leading-tight">{stage.name}</span>
                      <span className="text-[9px] text-[#9B9B9B]">{stage.date}</span>
                    </div>
                    {idx < proposal.stages.length - 1 && (
                      <div className={`h-0.5 flex-1 mb-6 ${stage.completed ? 'bg-[#6B8F71]' : 'bg-[#D4C5B0]'}`} />
                    )}
                  </div>
                ))}
              </div>

              {/* Progress bar */}
              <div className="h-2 bg-[#F5F0EB] rounded-full overflow-hidden mb-2">
                <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 1, delay: 0.3 }} className="h-full bg-[#6B8F71] rounded-full" />
              </div>
              <div className="text-xs text-[#9B9B9B] mb-3">{completedCount}/{proposal.stages.length} 个阶段已完成</div>

              {/* Expand button */}
              <button
                onClick={() => setExpandedId(isExpanded ? null : proposal.id)}
                className="flex items-center gap-1 text-xs text-[#A08B6D] hover:text-[#5C4A3A] transition-colors"
              >
                {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                {isExpanded ? '收起详情' : '查看详情'}
              </button>

              {/* Expanded details */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 pt-4 border-t border-[#D4C5B0] space-y-4">
                      <h4 className="text-sm font-semibold text-[#5C4A3A] flex items-center gap-1">
                        <MessageSquare className="w-4 h-4" /> 反馈记录
                      </h4>
                      <div className="space-y-3">
                        {proposal.feedbacks.map((fb, j) => (
                          <div key={j} className="flex gap-3">
                            <div className="w-8 h-8 rounded-lg bg-[#F5F0EB] flex items-center justify-center shrink-0">
                              <User className="w-4 h-4 text-[#A08B6D]" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2 mb-0.5">
                                <span className="text-xs font-medium text-[#5C4A3A]">{fb.name}</span>
                                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#F5F0EB] text-[#5C4A3A]">{fb.role}</span>
                                <span className="text-[10px] text-[#9B9B9B]">{fb.time}</span>
                              </div>
                              <p className="text-xs text-[#5C4A3A] leading-relaxed">{fb.content}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
