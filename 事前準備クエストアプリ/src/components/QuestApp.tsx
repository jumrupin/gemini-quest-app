import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  PlayCircle, 
  UserCircle, 
  HelpCircle, 
  CheckCircle2, 
  Lock, 
  Unlock, 
  Gift, 
  ChevronRight,
  X,
  Trophy,
  Calendar,
  Star
} from 'lucide-react';
import { cn } from '../lib/utils';

// --- Types ---
type QuestType = 'video' | 'profile' | 'quiz';

interface Quest {
  id: string;
  title: string;
  description: string;
  xp: number;
  type: QuestType;
  completed: boolean;
  icon: React.ElementType;
}

interface Reward {
  id: string;
  title: string;
  description: string;
  requiredXp: number;
}

// --- Initial Data ---
const INITIAL_QUESTS: Quest[] = [
  {
    id: 'q1',
    title: 'スクール紹介動画を見る',
    description: '当スクールの雰囲気や特徴を1分でチェック！',
    xp: 100,
    type: 'video',
    completed: false,
    icon: PlayCircle,
  },
  {
    id: 'q2',
    title: '目標・プロフィール入力',
    description: 'あなたに最適なカウンセリングを行うための事前アンケートです。',
    xp: 150,
    type: 'profile',
    completed: false,
    icon: UserCircle,
  },
  {
    id: 'q3',
    title: '実力チェッククイズ',
    description: '現在のレベルを把握するための簡単な3問のクイズです。',
    xp: 200,
    type: 'quiz',
    completed: false,
    icon: HelpCircle,
  }
];

const REWARDS: Reward[] = [
  {
    id: 'r1',
    title: 'オリジナル学習テキスト',
    description: '来店時にもれなくプレゼント！',
    requiredXp: 100,
  },
  {
    id: 'r2',
    title: '入会金 50% OFF チケット',
    description: '当日入会で初期費用が半額になります。',
    requiredXp: 450,
  }
];

export default function QuestApp() {
  const [quests, setQuests] = useState<Quest[]>(INITIAL_QUESTS);
  const [activeQuest, setActiveQuest] = useState<Quest | null>(null);
  const [totalXp, setTotalXp] = useState(0);

  // Calculate total XP on mount and when quests change
  useEffect(() => {
    const xp = quests.reduce((acc, quest) => quest.completed ? acc + quest.xp : acc, 0);
    setTotalXp(xp);
  }, [quests]);

  const handleCompleteQuest = (id: string) => {
    setQuests(prev => prev.map(q => q.id === id ? { ...q, completed: true } : q));
    setActiveQuest(null);
    
    // Trigger confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#F59E0B', '#10B981', '#3B82F6']
    });
  };

  const maxXp = quests.reduce((acc, q) => acc + q.xp, 0);
  const progressPercentage = Math.min(100, Math.round((totalXp / maxXp) * 100));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-20">
      {/* Mobile App Container */}
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-xl overflow-hidden relative">
        
        {/* Header Section */}
        <header className="bg-gradient-to-br from-indigo-600 to-violet-700 text-white p-6 rounded-b-[2rem] shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
            <Trophy size={160} />
          </div>
          
          <div className="relative z-10">
            <div className="flex justify-between items-center mb-4">
              <h1 className="text-xl font-bold tracking-tight">マイページ</h1>
              <div className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm flex items-center gap-1">
                <Calendar size={14} />
                来店まで あと 3 日
              </div>
            </div>
            
            <p className="text-indigo-100 text-sm mb-1">無料体験レッスンに向けて準備しよう！</p>
            <h2 className="text-2xl font-extrabold mb-6">事前準備クエスト</h2>

            {/* Progress Card */}
            <div className="bg-white rounded-2xl p-4 text-slate-800 shadow-md">
              <div className="flex justify-between items-end mb-2">
                <div>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">現在のレベル</p>
                  <p className="text-lg font-bold text-indigo-700 flex items-center gap-1">
                    <Star className="text-amber-400 fill-amber-400" size={18} />
                    ビギナー
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-slate-800">{totalXp} <span className="text-sm font-medium text-slate-500">XP</span></p>
                </div>
              </div>
              
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>
              <p className="text-xs text-slate-400 mt-2 text-right">
                次の特典まであと {REWARDS.find(r => r.requiredXp > totalXp)?.requiredXp ? REWARDS.find(r => r.requiredXp > totalXp)!.requiredXp - totalXp : 0} XP
              </p>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-8">
          
          {/* Quests Section */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800">クエスト一覧</h3>
              <span className="text-sm text-slate-500 font-medium">
                {quests.filter(q => q.completed).length} / {quests.length} 完了
              </span>
            </div>
            
            <div className="space-y-3">
              {quests.map((quest, index) => (
                <motion.button
                  key={quest.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => !quest.completed && setActiveQuest(quest)}
                  disabled={quest.completed}
                  className={cn(
                    "w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 flex items-center gap-4 group relative overflow-hidden",
                    quest.completed 
                      ? "border-emerald-100 bg-emerald-50/50 cursor-default" 
                      : "border-slate-100 bg-white hover:border-indigo-200 hover:shadow-md cursor-pointer"
                  )}
                >
                  {/* Icon */}
                  <div className={cn(
                    "p-3 rounded-xl flex-shrink-0 transition-colors",
                    quest.completed ? "bg-emerald-100 text-emerald-600" : "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100"
                  )}>
                    {quest.completed ? <CheckCircle2 size={24} /> : <quest.icon size={24} />}
                  </div>

                  {/* Content */}
                  <div className="flex-grow">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className={cn(
                        "font-bold text-base",
                        quest.completed ? "text-slate-500 line-through decoration-emerald-300 decoration-2" : "text-slate-800"
                      )}>
                        {quest.title}
                      </h4>
                      {!quest.completed && (
                        <span className="text-xs font-bold text-amber-500 bg-amber-50 px-2 py-0.5 rounded-full">
                          +{quest.xp} XP
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-500 line-clamp-1">{quest.description}</p>
                  </div>

                  {/* Arrow */}
                  {!quest.completed && (
                    <ChevronRight className="text-slate-300 group-hover:text-indigo-400 transition-colors" size={20} />
                  )}
                </motion.button>
              ))}
            </div>
          </section>

          {/* Rewards Section */}
          <section>
            <h3 className="text-lg font-bold text-slate-800 mb-4">獲得できる特典</h3>
            <div className="space-y-3">
              {REWARDS.map((reward, index) => {
                const isUnlocked = totalXp >= reward.requiredXp;
                return (
                  <motion.div
                    key={reward.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className={cn(
                      "p-4 rounded-2xl border-2 flex items-center gap-4 transition-all",
                      isUnlocked 
                        ? "border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 shadow-sm" 
                        : "border-slate-100 bg-slate-50 opacity-70"
                    )}
                  >
                    <div className={cn(
                      "p-3 rounded-full flex-shrink-0",
                      isUnlocked ? "bg-amber-100 text-amber-600" : "bg-slate-200 text-slate-400"
                    )}>
                      {isUnlocked ? <Unlock size={20} /> : <Lock size={20} />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <h4 className={cn("font-bold", isUnlocked ? "text-amber-900" : "text-slate-600")}>
                          {reward.title}
                        </h4>
                      </div>
                      <p className={cn("text-xs", isUnlocked ? "text-amber-700" : "text-slate-500")}>
                        {isUnlocked ? "ロック解除済み！来店時にご利用いただけます。" : `${reward.requiredXp} XPでロック解除`}
                      </p>
                    </div>
                    {isUnlocked && (
                      <div className="ml-auto">
                        <Gift className="text-amber-400" size={24} />
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </section>

        </main>
      </div>

      {/* Quest Modals */}
      <AnimatePresence>
        {activeQuest && (
          <QuestModal 
            quest={activeQuest} 
            onClose={() => setActiveQuest(null)} 
            onComplete={() => handleCompleteQuest(activeQuest.id)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Quest Modal Component ---
function QuestModal({ quest, onClose, onComplete }: { quest: Quest, onClose: () => void, onComplete: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAction = () => {
    setIsSubmitting(true);
    // Simulate API call or task duration
    setTimeout(() => {
      setIsSubmitting(false);
      onComplete();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
      />
      
      {/* Modal Content */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]"
      >
        <div className="p-4 flex justify-between items-center border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-100 text-indigo-600 p-2 rounded-lg">
              <quest.icon size={20} />
            </div>
            <h3 className="font-bold text-slate-800">クエスト</h3>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          <h2 className="text-2xl font-extrabold text-slate-800 mb-2">{quest.title}</h2>
          <p className="text-slate-600 mb-6">{quest.description}</p>

          {/* Dynamic Content based on Quest Type */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 mb-6">
            {quest.type === 'video' && (
              <div className="aspect-video bg-slate-800 rounded-xl flex items-center justify-center relative overflow-hidden group cursor-pointer">
                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Video thumbnail" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                <PlayCircle size={64} className="text-white relative z-10 opacity-80 group-hover:scale-110 transition-transform" />
              </div>
            )}

            {quest.type === 'profile' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">学習の目的は？</label>
                  <select className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option>日常会話を楽しみたい</option>
                    <option>ビジネスで活用したい</option>
                    <option>資格試験対策</option>
                    <option>その他</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">現在のレベル感</label>
                  <div className="flex gap-2">
                    {['初心者', '中級者', '上級者'].map(level => (
                      <button key={level} className="flex-1 py-2 border border-slate-200 rounded-xl text-sm font-medium hover:border-indigo-500 hover:bg-indigo-50 transition-colors focus:ring-2 focus:ring-indigo-500 focus:bg-indigo-50 focus:border-indigo-500">
                        {level}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {quest.type === 'quiz' && (
              <div className="space-y-4">
                <p className="font-bold text-slate-800">Q1. 次の日本語を英語にしてください。</p>
                <p className="text-slate-600">「週末はたいてい映画を見ます。」</p>
                <div className="space-y-2 mt-4">
                  {[
                    'I usually watch movies on weekends.',
                    'I am watching movies on weekends.',
                    'I watched movies on weekends.'
                  ].map((option, i) => (
                    <button key={i} className="w-full text-left px-4 py-3 border border-slate-200 rounded-xl text-sm hover:border-indigo-500 hover:bg-indigo-50 transition-colors focus:ring-2 focus:ring-indigo-500 focus:bg-indigo-50 focus:border-indigo-500">
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
            <div className="flex items-center gap-2 text-amber-800 font-bold">
              <Star className="fill-amber-400 text-amber-400" size={20} />
              クリア報酬
            </div>
            <div className="text-xl font-black text-amber-600">+{quest.xp} XP</div>
          </div>

          <button 
            onClick={handleAction}
            disabled={isSubmitting}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-200 transition-all active:scale-[0.98] flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              />
            ) : (
              <>
                クエストを完了する
                <ChevronRight size={20} />
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
