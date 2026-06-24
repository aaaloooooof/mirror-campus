import { useState } from 'react';
import { Star, CheckCircle, RotateCcw, XCircle } from 'lucide-react';
import { proposals } from '@/data/mockData';

const statusMap: Record<string, { label: string; color: string }> = {
  reviewing: { label: '待审核', color: '#C4A95A' },
  adopted: { label: '已通过', color: '#6B8F71' },
  rejected: { label: '已退回', color: '#B87878' },
};

const pendingProposals = proposals.filter((p) => p.status === 'reviewing');

export default function TeacherReviewPage() {
  const [selectedId, setSelectedId] = useState(pendingProposals[0]?.id || '');
  const [ratings, setRatings] = useState<Record<string, number>>({ 问题识别度: 4, 数据充分性: 3, 方案可行性: 5, 表达清晰度: 4 });
  const [comment, setComment] = useState('');
  const [filter, setFilter] = useState('pending');

  const selected = pendingProposals.find((p) => p.id === selectedId) || pendingProposals[0];

  if (!selected) {
    return (
      <div className="text-center py-20">
        <div className="text-5xl mb-4 text-[#D4C5B0]">✅</div>
        <h3 className="text-lg font-semibold text-[#5C4A3A]">暂无待审核提案</h3>
        <p className="text-sm text-[#9B9B9B]">所有提案已审核完毕</p>
      </div>
    );
  }

  const handleStar = (key: string, value: number) => {
    setRatings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div>
      <div className="text-xs text-[#9B9B9B] mb-2">学生提案中心 &gt; <span className="text-[#5C4A3A]">教师审核</span></div>
      <h2 className="font-serif-sc text-2xl font-semibold text-[#5C4A3A] mb-6">教师审核</h2>

      <div className="grid lg:grid-cols-3 gap-6" style={{ height: 'calc(100vh - 220px)' }}>
        {/* Pending list */}
        <div className="bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] overflow-hidden flex flex-col">
          <div className="flex border-b border-[#D4C5B0]">
            {['pending', 'reviewed', 'all'].map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`flex-1 py-2.5 text-xs font-medium transition-colors ${
                filter === f ? 'bg-[#F5F0EB] text-[#5C4A3A]' : 'text-[#9B9B9B] hover:bg-[#F5F0EB]/50'
              }`}>
                {f === 'pending' ? `待审核(${pendingProposals.length})` : f === 'reviewed' ? '已审核(45)' : '全部(60)'}
              </button>
            ))}
          </div>
          <div className="flex-1 overflow-y-auto">
            {pendingProposals.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedId(p.id)}
                className={`w-full text-left p-3 border-b border-[#D4C5B0]/50 transition-colors ${
                  selectedId === p.id ? 'bg-[#F5F0EB] border-l-[3px] border-l-[#5C4A3A]' : 'hover:bg-[#F5F0EB]'
                }`}
              >
                <div className="text-sm font-medium text-[#5C4A3A] truncate mb-1">{p.title}</div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] px-1.5 py-0.5 rounded text-white" style={{ backgroundColor: statusMap[p.status]?.color }}>{statusMap[p.status]?.label}</span>
                  <span className="text-[10px] text-[#9B9B9B]">{p.author} · {p.time}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Detail */}
        <div className="lg:col-span-2 flex flex-col gap-4 overflow-hidden">
          {/* Proposal content */}
          <div className="bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] p-5 flex-1 overflow-y-auto">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-2 py-0.5 rounded text-xs text-white" style={{ backgroundColor: statusMap[selected.status]?.color }}>{statusMap[selected.status]?.label}</span>
              <span className="text-xs text-[#9B9B9B]">{selected.author} · {selected.authorClass} · {selected.time}</span>
            </div>
            <h3 className="font-serif-sc text-xl font-semibold text-[#5C4A3A] mb-3">{selected.title}</h3>
            <p className="text-sm text-[#5C4A3A] leading-relaxed mb-4">{selected.summary}</p>

            {/* Expandable sections */}
            {[
              { title: '问题描述', content: '操场垃圾桶容量不足，午餐后30分钟内 frequently 满溢，影响校园环境。经观察，现有5个垃圾桶分布在操场四周，但午餐高峰期人流量大，垃圾产生量远超预期。' },
              { title: '现状分析', content: '通过对操场一周的观察记录，午餐后垃圾量达到35kg，是其他时段的3.2倍。问卷调查结果显示85%的学生反映垃圾桶经常满溢。' },
              { title: '方案建议', content: '建议增加3个垃圾摆放点，分别设在操场东侧入口、篮球场旁和足球场角落。同时更换为更大容量的分类垃圾桶。' },
              { title: '实施计划', content: '第一步：提交提案（已完成）\n第二步：总务处评估（预计1周）\n第三步：采购和安装（预计2周）\n第四步：验收和评估（预计1周）' },
            ].map((section) => (
              <details key={section.title} className="mb-2">
                <summary className="cursor-pointer text-sm font-medium text-[#5C4A3A] py-2 hover:text-[#A08B6D] transition-colors flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#A08B6D]" />
                  {section.title}
                </summary>
                <p className="text-xs text-[#5C4A3A] leading-relaxed pl-4 py-2 whitespace-pre-line">{section.content}</p>
              </details>
            ))}
          </div>

          {/* Review panel */}
          <div className="bg-[#F5F0EB] rounded-xl p-5">
            <h3 className="font-semibold text-[#5C4A3A] mb-3">审核意见</h3>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {Object.entries(ratings).map(([key, value]) => (
                <div key={key} className="flex items-center gap-2">
                  <span className="text-xs text-[#5C4A3A] w-20">{key}</span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button key={star} onClick={() => handleStar(key, star)}>
                        <Star className={`w-4 h-4 ${star <= value ? 'text-[#C4A95A] fill-[#C4A95A]' : 'text-[#D4C5B0]'}`} />
                      </button>
                    ))}
                  </div>
                  <span className="text-xs text-[#9B9B9B]">{value}分</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              {['数据充分，建议通过', '方案可行，补充细节', '需要更多证据支撑'].map((t) => (
                <button key={t} onClick={() => setComment(t)} className="px-2.5 py-1 rounded-full text-[10px] bg-[#FDFBF9] text-[#5C4A3A] hover:bg-[#D4C5B0] transition-colors">{t}</button>
              ))}
            </div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="写下你的审核意见..."
              className="w-full bg-[#FDFBF9] rounded-lg px-3 py-2 text-sm mb-3 outline-none resize-none"
              rows={2}
            />
            <div className="flex gap-3">
              <button className="flex items-center gap-1 px-4 py-2 rounded-lg text-sm bg-[#6B8F71] text-[#FDFBF9] hover:opacity-90 transition-opacity">
                <CheckCircle className="w-4 h-4" /> 通过
              </button>
              <button className="flex items-center gap-1 px-4 py-2 rounded-lg text-sm bg-[#C4A95A] text-[#FDFBF9] hover:opacity-90 transition-opacity">
                <RotateCcw className="w-4 h-4" /> 退回修改
              </button>
              <button className="flex items-center gap-1 px-4 py-2 rounded-lg text-sm bg-[#B87878] text-[#FDFBF9] hover:opacity-90 transition-opacity">
                <XCircle className="w-4 h-4" /> 拒绝
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
