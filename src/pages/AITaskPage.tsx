import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Brain, Check, RotateCcw, Sparkles } from 'lucide-react';
import { aiChatHistory, generatedTasks } from '@/data/mockData';
import type { ChatMessage } from '@/types';

export default function AITaskPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(aiChatHistory);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [tasks] = useState(generatedTasks);
  const [selectedTasks, setSelectedTasks] = useState<Set<string>>(new Set());
  const chatEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = ['分析数据', '生成问题', '提供方法', '检查提案'];

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'student', content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const aiReply: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: '我已经根据你的描述生成了以下探究任务。你可以勾选需要的任务，然后点击"接受全部任务"来开始你的探究。',
      };
      setMessages((prev) => [...prev, aiReply]);
      setIsTyping(false);
    }, 2000);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const toggleTask = (id: string) => {
    setSelectedTasks((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div>
      <div className="text-xs text-[#9B9B9B] mb-2">校园探究中心 &gt; <span className="text-[#5C4A3A]">AI探究任务生成</span></div>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-[#5C4A3A] flex items-center justify-center">
          <Brain className="w-5 h-5 text-[#D4966A]" />
        </div>
        <div>
          <h2 className="font-serif-sc text-2xl font-semibold text-[#5C4A3A]">AI探究任务生成</h2>
          <p className="text-xs text-[#9B9B9B]">与AI导师对话，生成你的探究任务</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-6" style={{ height: 'calc(100vh - 200px)' }}>
        {/* Chat area */}
        <div className="lg:col-span-3 bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <AnimatePresence>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'student' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'ai' && (
                    <div className="w-8 h-8 rounded-lg bg-[#5C4A3A] flex items-center justify-center mr-2 shrink-0 mt-1">
                      <Brain className="w-4 h-4 text-[#D4966A]" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] px-4 py-3 rounded-xl text-sm leading-relaxed whitespace-pre-line ${
                      msg.role === 'student'
                        ? 'bg-[#5C4A3A] text-[#FDFBF9] rounded-tr-sm'
                        : 'bg-[#F5F0EB] text-[#5C4A3A] rounded-tl-sm'
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isTyping && (
              <div className="flex items-start gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#5C4A3A] flex items-center justify-center shrink-0">
                  <Brain className="w-4 h-4 text-[#D4966A] animate-ai-pulse" />
                </div>
                <div className="bg-[#F5F0EB] px-4 py-3 rounded-xl rounded-tl-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-[#A08B6D] typing-dot" />
                    <div className="w-2 h-2 rounded-full bg-[#A08B6D] typing-dot" />
                    <div className="w-2 h-2 rounded-full bg-[#A08B6D] typing-dot" />
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input area */}
          <div className="p-4 border-t border-[#D4C5B0]">
            <div className="flex gap-2 mb-2 overflow-x-auto">
              {quickPrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => setInput(p)}
                  className="px-3 py-1 rounded-full text-xs bg-[#F5F0EB] text-[#5C4A3A] hover:bg-[#D4C5B0] transition-colors shrink-0"
                >
                  {p}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="输入你想探究的问题..."
                className="flex-1 bg-[#F5F0EB] rounded-lg px-4 py-2.5 text-sm text-[#5C4A3A] outline-none focus:ring-2 focus:ring-[#A08B6D]"
              />
              <button
                onClick={handleSend}
                className="w-10 h-10 bg-[#5C4A3A] rounded-lg flex items-center justify-center hover:bg-[#4A3D30] transition-colors"
              >
                <Send className="w-4 h-4 text-[#FDFBF9]" />
              </button>
            </div>
          </div>
        </div>

        {/* Task preview panel */}
        <div className="lg:col-span-2 bg-[#FDFBF9] rounded-xl border border-[#D4C5B0] p-5 overflow-y-auto">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-[#D4966A]" />
            <h3 className="font-serif-sc text-lg font-semibold text-[#5C4A3A]">生成的探究任务</h3>
          </div>
          <div className="space-y-3 mb-4">
            {tasks.map((task, i) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`border rounded-xl p-4 transition-all cursor-pointer ${
                  selectedTasks.has(task.id) ? 'border-[#6B8F71] bg-[#6B8F71]/5' : 'border-[#D4C5B0] hover:border-[#A08B6D]'
                }`}
                onClick={() => toggleTask(task.id)}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    selectedTasks.has(task.id) ? 'bg-[#6B8F71] border-[#6B8F71]' : 'border-[#D4C5B0]'
                  }`}>
                    {selectedTasks.has(task.id) && <Check className="w-3 h-3 text-white" />}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-[#5C4A3A] mb-1">{task.title}</h4>
                    <p className="text-xs text-[#9B9B9B] mb-2">{task.description}</p>
                    <div className="flex gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] bg-[#F5F0EB] text-[#5C4A3A]">{task.method}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] bg-[#F5F0EB] text-[#5C4A3A]">预计{task.estimatedTime}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] bg-[#5C4A3A] text-[#FDFBF9]">AI推荐</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="space-y-2">
            <button className="w-full bg-[#5C4A3A] text-[#FDFBF9] py-2.5 rounded-lg text-sm font-medium hover:bg-[#4A3D30] transition-colors">
              接受全部任务
            </button>
            <button className="w-full border border-[#D4C5B0] text-[#5C4A3A] py-2.5 rounded-lg text-sm hover:bg-[#F5F0EB] transition-colors">
              修改任务
            </button>
            <button className="w-full flex items-center justify-center gap-1 text-[#A08B6D] py-2 text-xs hover:text-[#5C4A3A] transition-colors">
              <RotateCcw className="w-3 h-3" /> 重新生成
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
