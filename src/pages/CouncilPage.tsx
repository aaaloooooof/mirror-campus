import { useState } from 'react';
import { motion } from 'framer-motion';
import { ThumbsUp, ThumbsDown, Minus, Send, Clock } from 'lucide-react';
import { speeches } from '@/data/mockData';

export default function CouncilPage() {
  const [userVote, setUserVote] = useState<string | null>(null);
  const [voteResults, setVoteResults] = useState({ support: 12, oppose: 3, abstain: 1 });
  const [newSpeech, setNewSpeech] = useState('');
  const [chatMessages, setChatMessages] = useState(speeches);

  const total = voteResults.support + voteResults.oppose + voteResults.abstain;
  const supportPct = (voteResults.support / total) * 100;
  const opposePct = (voteResults.oppose / total) * 100;
  const abstainPct = (voteResults.abstain / total) * 100;

  const handleVote = (type: string) => {
    if (userVote) return;
    setUserVote(type);
    setVoteResults((prev) => ({ ...prev, [type]: prev[type as keyof typeof prev] + 1 }));
  };

  const handleSend = () => {
    if (!newSpeech.trim()) return;
    setChatMessages((prev) => [...prev, {
      id: Date.now().toString(), role: 'student', name: '我', avatar: '/images/avatar-student-1.jpg', content: newSpeech, time: '刚刚'
    }]);
    setNewSpeech('');
  };

  return (
    <div>
      <div className="text-xs text-[#9B9B9B] mb-2">学生提案中心 &gt; <span className="text-[#5C4A3A]">校园议事厅</span></div>

      {/* Topic header */}
      <div className="bg-[#5C4A3A] rounded-xl p-6 mb-6">
        <div className="text-xs text-[#D4C5B0] mb-1">第3期校园议事厅</div>
        <h2 className="font-serif-sc text-xl font-semibold text-[#FDFBF9] mb-2">关于增加食堂餐具摆放点的建议</h2>
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="text-[#D4C5B0]">提案人: 张明 · 初2025级3班</span>
          <span className="px-2 py-0.5 rounded text-xs bg-[#C4A95A] text-white">讨论中</span>
          <span className="flex items-center gap-1 text-[#D4C5B0]"><Clock className="w-3 h-3" /> 剩余15分钟</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Speech list */}
        <div className="lg:col-span-3 bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] flex flex-col" style={{ height: 'calc(100vh - 360px)' }}>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {chatMessages.map((speech) => (
              <div key={speech.id} className={`flex gap-3 ${speech.role === 'admin' ? 'justify-center' : ''}`}>
                {speech.role !== 'admin' && (
                  <img src={speech.avatar} alt="" className="w-9 h-9 rounded-lg object-cover shrink-0 self-start" />
                )}
                <div className={`max-w-[80%] ${speech.role === 'admin' ? 'w-full text-center' : ''}`}>
                  {speech.role !== 'admin' && (
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-[#5C4A3A]">{speech.name}</span>
                      <span className="text-[10px] text-[#9B9B9B]">{speech.time}</span>
                      {speech.role === 'teacher' && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#8B6F8D]/15 text-[#8B6F8D]">教师</span>
                      )}
                    </div>
                  )}
                  <div
                    className={`px-4 py-3 rounded-xl text-sm leading-relaxed ${
                      speech.role === 'admin'
                        ? 'bg-[#F5F0EB] inline-block'
                        : speech.role === 'teacher'
                        ? 'bg-[#EDE8F6] border-l-[3px] border-[#8B6F8D]'
                        : 'bg-[#F5F0EB]'
                    }`}
                  >
                    {speech.role === 'admin' && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#5C4A3A] text-[#FDFBF9] mr-2">主持人</span>
                    )}
                    {speech.content}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-[#D4C5B0]">
            <div className="flex gap-2 mb-2">
              {['支持', '补充', '提问'].map((t) => (
                <button key={t} className="px-2.5 py-1 rounded-full text-[10px] bg-[#F5F0EB] text-[#5C4A3A] hover:bg-[#D4C5B0] transition-colors">{t}</button>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={newSpeech}
                onChange={(e) => setNewSpeech(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="发表你的意见..."
                className="flex-1 bg-[#F5F0EB] rounded-lg px-4 py-2 text-sm outline-none"
              />
              <button onClick={handleSend} className="px-4 py-2 bg-[#5C4A3A] text-[#FDFBF9] rounded-lg hover:bg-[#4A3D30] transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Vote panel */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] p-5">
            <h3 className="font-semibold text-[#5C4A3A] mb-4">表决</h3>
            {!userVote ? (
              <div className="space-y-2 mb-4">
                {[
                  { key: 'support', label: '支持', icon: ThumbsUp, color: '#6B8F71' },
                  { key: 'oppose', label: '反对', icon: ThumbsDown, color: '#B87878' },
                  { key: 'abstain', label: '弃权', icon: Minus, color: '#9B9B9B' },
                ].map((vote) => (
                  <button
                    key={vote.key}
                    onClick={() => handleVote(vote.key)}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium text-white hover:opacity-90 transition-opacity"
                    style={{ backgroundColor: vote.color }}
                  >
                    <vote.icon className="w-4 h-4" /> {vote.label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center mb-4 py-2">
                <span className="text-sm text-[#6B8F71]">已投票 · {userVote === 'support' ? '支持' : userVote === 'oppose' ? '反对' : '弃权'}</span>
              </div>
            )}

            {/* Results */}
            <div className="space-y-2 pt-3 border-t border-[#D4C5B0]">
              {[
                { key: 'support', label: '支持', count: voteResults.support, pct: supportPct, color: '#6B8F71' },
                { key: 'oppose', label: '反对', count: voteResults.oppose, pct: opposePct, color: '#B87878' },
                { key: 'abstain', label: '弃权', count: voteResults.abstain, pct: abstainPct, color: '#9B9B9B' },
              ].map((r) => (
                <div key={r.key}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#5C4A3A]">{r.label} {r.count}票</span>
                    <span className="text-[#9B9B9B]">{r.pct.toFixed(1)}%</span>
                  </div>
                  <div className="h-2 bg-[#F5F0EB] rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${r.pct}%` }} transition={{ duration: 0.8 }} className="h-full rounded-full" style={{ backgroundColor: r.color }} />
                  </div>
                </div>
              ))}
              <p className="text-xs text-[#9B9B9B] text-center mt-2">共{total + (userVote ? 0 : 0)}人参与投票</p>
            </div>
          </div>

          {/* History */}
          <div className="bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] p-5">
            <h4 className="font-semibold text-[#5C4A3A] mb-3 text-sm">历史议题</h4>
            {[
              { title: '走廊灯光节能改造', status: '已实施', statusColor: '#6B8F71' },
              { title: '图书馆延长开放时间', status: '讨论中', statusColor: '#C4A95A' },
            ].map((h, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-[#D4C5B0]/50 last:border-0">
                <span className="text-xs text-[#5C4A3A]">{h.title}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded text-white" style={{ backgroundColor: h.statusColor }}>{h.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
