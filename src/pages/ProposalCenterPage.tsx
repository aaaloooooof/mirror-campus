import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Plus, Filter, Grid3X3, List, ThumbsUp, MessageCircle
} from 'lucide-react';
import { proposals } from '@/data/mockData';

const categories = ['全部', '校园环境', '设施改善', '校园文化', '管理制度', '课程活动'];
const statuses = ['全部', '草稿', '审核中', '已采纳', '已实施', '已退回'];
const sorts = ['最新', '最热', '最多评论'];

const statusConfig: Record<string, { color: string; label: string }> = {
  draft: { color: '#9B9B9B', label: '草稿' },
  reviewing: { color: '#C4A95A', label: '审核中' },
  adopted: { color: '#6B8F71', label: '已采纳' },
  implemented: { color: '#6B8F71', label: '已实施' },
  rejected: { color: '#B87878', label: '已退回' },
};

const categoryColors: Record<string, string> = {
  '校园环境': '#6B8F71', '设施改善': '#5B7FA7', '校园文化': '#8B6F8D', '管理制度': '#D4966A', '课程活动': '#C4A95A',
};

export default function ProposalCenterPage() {
  const [activeCategory, setActiveCategory] = useState('全部');
  const [activeStatus, setActiveStatus] = useState('全部');
  const [sortBy, setSortBy] = useState('最新');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filtered = useMemo(() => {
    let data = [...proposals];
    if (activeCategory !== '全部') data = data.filter((p) => p.category === activeCategory);
    if (activeStatus !== '全部') {
      const stMap: Record<string, string> = { '草稿': 'draft', '审核中': 'reviewing', '已采纳': 'adopted', '已实施': 'implemented', '已退回': 'rejected' };
      data = data.filter((p) => p.status === stMap[activeStatus]);
    }
    if (sortBy === '最热') data.sort((a, b) => b.votes - a.votes);
    else if (sortBy === '最多评论') data.sort((a, b) => b.comments - a.comments);
    return data;
  }, [activeCategory, activeStatus, sortBy]);

  const stats = [
    { num: '127', label: '总提案数' },
    { num: '32', label: '已采纳' },
    { num: '15', label: '待审核' },
  ];

  return (
    <div>
      <div className="text-xs text-[#9B9B9B] mb-2">学生提案中心 &gt; <span className="text-[#5C4A3A]">提案大厅</span></div>
      <h2 className="font-serif-sc text-2xl font-semibold text-[#5C4A3A] mb-4">学生提案中心</h2>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-[#FDFBF9] rounded-xl p-4 border border-[#D4C5B0]">
            <div className="text-2xl font-bold text-[#5C4A3A]">{s.num}</div>
            <div className="text-xs text-[#9B9B9B]">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Action bar */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <Link to="/proposal/edit" className="flex items-center gap-1 bg-[#5B7FA7] text-[#FDFBF9] px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
          <Plus className="w-4 h-4" /> 发起新提案
        </Link>
        <div className="flex items-center gap-1">
          <Filter className="w-4 h-4 text-[#9B9B9B]" />
          {categories.map((c) => (
            <button key={c} onClick={() => setActiveCategory(c)} className={`px-2.5 py-1 rounded text-xs transition-colors ${activeCategory === c ? 'bg-[#5C4A3A] text-[#FDFBF9]' : 'text-[#9B9B9B] hover:bg-[#F5F0EB]'}`}>{c}</button>
          ))}
        </div>
        <div className="flex items-center gap-1 ml-2">
          {statuses.map((s) => (
            <button key={s} onClick={() => setActiveStatus(s)} className={`px-2.5 py-1 rounded text-xs transition-colors ${activeStatus === s ? 'bg-[#5C4A3A] text-[#FDFBF9]' : 'text-[#9B9B9B] hover:bg-[#F5F0EB]'}`}>{s}</button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2">
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-[#F5F0EB] rounded-lg px-2 py-1 text-xs text-[#5C4A3A] outline-none">
            {sorts.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-[#5C4A3A] text-[#FDFBF9]' : 'text-[#9B9B9B]'}`}><Grid3X3 className="w-4 h-4" /></button>
          <button onClick={() => setViewMode('list')} className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-[#5C4A3A] text-[#FDFBF9]' : 'text-[#9B9B9B]'}`}><List className="w-4 h-4" /></button>
        </div>
      </div>

      {/* Proposals */}
      {viewMode === 'grid' ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((proposal, i) => {
            const st = statusConfig[proposal.status];
            return (
              <motion.div key={proposal.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <div className="bg-[#FDFBF9] rounded-xl border-t-4 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all" style={{ borderTopColor: categoryColors[proposal.category] || '#D4C5B0' }}>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] text-white" style={{ backgroundColor: st.color }}>{st.label}</span>
                      <span className="text-[10px] text-[#9B9B9B]">{proposal.time}</span>
                    </div>
                    <h4 className="text-base font-semibold text-[#5C4A3A] mb-2 line-clamp-2">{proposal.title}</h4>
                    <p className="text-xs text-[#9B9B9B] mb-4 line-clamp-3">{proposal.summary}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img src={proposal.authorAvatar || '/images/avatar-student-1.jpg'} alt="" className="w-6 h-6 rounded object-cover" />
                        <span className="text-xs text-[#9B9B9B]">{proposal.author} · {proposal.authorClass}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-[#9B9B9B]">
                        <span className="flex items-center gap-1"><ThumbsUp className="w-3 h-3" />{proposal.votes}</span>
                        <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" />{proposal.comments}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] divide-y divide-[#D4C5B0]">
          {filtered.map((proposal) => {
            const st = statusConfig[proposal.status];
            return (
              <div key={proposal.id} className="flex items-center gap-4 p-4 hover:bg-[#F5F0EB] transition-colors">
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: st.color }} />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-[#5C4A3A] truncate">{proposal.title}</h4>
                  <span className="text-[10px] px-1.5 py-0.5 rounded text-white" style={{ backgroundColor: categoryColors[proposal.category] }}>{proposal.category}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <img src={proposal.authorAvatar || '/images/avatar-student-1.jpg'} alt="" className="w-5 h-5 rounded object-cover" />
                  <span className="text-xs text-[#9B9B9B]">{proposal.author}</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-[#9B9B9B] shrink-0">
                  <span className="flex items-center gap-1"><ThumbsUp className="w-3 h-3" />{proposal.votes}</span>
                  <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" />{proposal.comments}</span>
                </div>
                <span className="text-xs text-[#9B9B9B] shrink-0">{proposal.time}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
