import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Users, Clock, BookOpen, BarChart3, GraduationCap, Brain, Wrench } from 'lucide-react';
import { courses } from '@/data/mockData';

const categories = ['全部', '探究方法', '数据分析', '提案写作', '校园研究', 'AI工具'];
const sorts = ['最新', '最热', '推荐'];

const categoryIcons: Record<string, typeof BookOpen> = {
  '探究方法': Wrench, '数据分析': BarChart3, '提案写作': GraduationCap, '校园研究': BookOpen, 'AI工具': Brain,
};

export default function CurriculumPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('全部');
  const [sortBy, setSortBy] = useState('最新');

  const filtered = useMemo(() => {
    let data = [...courses];
    if (search.trim()) data = data.filter((c) => c.name.includes(search) || c.description.includes(search));
    if (activeCategory !== '全部') data = data.filter((c) => c.category === activeCategory);
    if (sortBy === '最热') data.sort((a, b) => b.students - a.students);
    return data;
  }, [search, activeCategory, sortBy]);

  return (
    <div>
      <div className="text-xs text-[#9B9B9B] mb-2">成长档案中心 &gt; <span className="text-[#5C4A3A]">校本课程库</span></div>
      <h2 className="font-serif-sc text-2xl font-semibold text-[#5C4A3A] mb-6">校本课程库</h2>

      {/* Search & filter */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="flex items-center bg-[#FDFBF9] border border-[#D4C5B0] rounded-lg px-3 py-2">
          <Search className="w-4 h-4 text-[#9B9B9B]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索课程..."
            className="bg-transparent border-none outline-none text-sm text-[#5C4A3A] ml-2 w-40 placeholder:text-[#9B9B9B]"
          />
        </div>
        <div className="flex gap-1">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${
                activeCategory === c ? 'bg-[#5C4A3A] text-[#FDFBF9]' : 'bg-[#F5F0EB] text-[#9B9B9B] hover:text-[#5C4A3A]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-1">
          {sorts.map((s) => (
            <button
              key={s}
              onClick={() => setSortBy(s)}
              className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${
                sortBy === s ? 'bg-[#5C4A3A] text-[#FDFBF9]' : 'bg-[#F5F0EB] text-[#9B9B9B]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Course grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.map((course, i) => {
          const Icon = categoryIcons[course.category] || BookOpen;
          return (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer">
                <div className="h-36 flex items-center justify-center" style={{ backgroundColor: course.coverColor + '15' }}>
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: course.coverColor + '25' }}
                  >
                    <Icon className="w-8 h-8" style={{ color: course.coverColor }} />
                  </div>
                </div>
                <div className="p-4">
                  <span className="text-[10px] px-2 py-0.5 rounded-full text-white mb-2 inline-block" style={{ backgroundColor: course.coverColor }}>
                    {course.category}
                  </span>
                  <h4 className="text-sm font-semibold text-[#5C4A3A] mb-1">{course.name}</h4>
                  <p className="text-xs text-[#9B9B9B] mb-3 line-clamp-2">{course.description}</p>
                  <div className="flex items-center gap-3 text-[10px] text-[#9B9B9B]">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{course.hours}课时</span>
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" />{course.students}人</span>
                    <span className="flex items-center gap-1"><GraduationCap className="w-3 h-3" />{course.difficulty}</span>
                  </div>
                  <button className="w-full mt-3 py-2 rounded-lg text-xs font-medium bg-[#5C4A3A] text-[#FDFBF9] hover:bg-[#4A3D30] transition-colors">
                    开始学习
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
