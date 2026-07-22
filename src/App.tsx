import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen,
  Award,
  CheckCircle,
  XCircle,
  ArrowRight,
  Lock,
  Moon,
  Sun,
  ChevronRight,
  RefreshCw,
  Home,
  GraduationCap,
  Sparkles,
  BarChart2,
  Undo2,
  AlertCircle,
  Plus,
  Trash2,
  Save,
  ExternalLink
} from "lucide-react";
import {
  JUNIOR_SUBJECTS,
  SENIOR_SUBJECTS,
  NewsData,
  Question,
  UnitData,
  ScoreRecord,
  SubjectInfo,
  UnitInfo
} from "./types";

export default function App() {
  // Navigation State: hash-based routing
  const [currentHash, setCurrentHash] = useState<string>(window.location.hash || "#home");
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("social_study_theme");
    if (saved === "light" || saved === "dark") return saved;
    return "light";
  });

  // Score stats state
  const [stats, setStats] = useState<{
    junior: { correct: number; total: number; percent: number };
    senior: { correct: number; total: number; percent: number };
  }>({
    junior: { correct: 0, total: 0, percent: 0 },
    senior: { correct: 0, total: 0, percent: 0 }
  });

  // Current selected entities
  const [selectedSchool, setSelectedSchool] = useState<"junior" | "senior">("junior");
  const [selectedSubject, setSelectedSubject] = useState<"geography" | "history" | "civics">("geography");
  const [selectedUnitId, setSelectedUnitId] = useState<string>("");
  const [selectedUnitName, setSelectedUnitName] = useState<string>("");

  // Quiz game state
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizLoading, setQuizLoading] = useState<boolean>(false);

  // Home Screen States
  const [news, setNews] = useState<NewsData>({ junior: [], senior: [] });
  const [newsTab, setNewsTab] = useState<"junior" | "senior">("junior");
  const [newsLoading, setNewsLoading] = useState<boolean>(true);

  // Admin / Modal States
  const [adminPassword, setAdminPassword] = useState<string>("");
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);
  const [showAdminModal, setShowAdminModal] = useState<boolean>(false);
  const [adminError, setAdminError] = useState<string>("");
  const [newsUpdating, setNewsUpdating] = useState<boolean>(false);
  const [adminSuccessMsg, setAdminSuccessMsg] = useState<string>("");

  // Admin Unit Question Manager States
  const [adminSelectedSchool, setAdminSelectedSchool] = useState<"junior" | "senior">("junior");
  const [adminSelectedSubject, setAdminSelectedSubject] = useState<"geography" | "history" | "civics">("geography");
  const [adminSelectedUnitId, setAdminSelectedUnitId] = useState<string>("unit01");
  const [adminQuestions, setAdminQuestions] = useState<Question[]>([]);
  const [adminUnitName, setAdminUnitName] = useState<string>("");
  const [adminLoading, setAdminLoading] = useState<boolean>(false);
  const [adminSaveSuccess, setAdminSaveSuccess] = useState<string>("");

  // Hash-based routing effect
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || "#home");
      // Scroll to top on page change
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Theme configuration effect
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("social_study_theme", theme);
  }, [theme]);

  // Load news and statistics
  useEffect(() => {
    fetchNews();
    calculateStats();
  }, [currentHash]);

  // Fetch news data
  const fetchNews = async () => {
    try {
      setNewsLoading(true);
      const res = await fetch("/api/news");
      if (res.ok) {
        const data = await res.json();
        setNews(data);
      }
    } catch (e) {
      console.error("Failed to fetch news", e);
    } finally {
      setNewsLoading(false);
    }
  };

  // Helper: Retrieve all saved unit scores from localStorage to calculate total stats
  const calculateStats = () => {
    let jrCorrect = 0, jrTotal = 0;
    let srCorrect = 0, srTotal = 0;

    // Loop through Junior Subjects
    JUNIOR_SUBJECTS.forEach((subject) => {
      subject.units.forEach((unit) => {
        const key = `junior_${subject.id}_${unit.id}`;
        const saved = localStorage.getItem(key);
        if (saved) {
          try {
            const parsed: ScoreRecord = JSON.parse(saved);
            jrCorrect += parsed.correct;
            jrTotal += parsed.total;
          } catch (e) {
            console.error(e);
          }
        }
      });
    });

    // Loop through Senior Subjects
    SENIOR_SUBJECTS.forEach((subject) => {
      subject.units.forEach((unit) => {
        const key = `senior_${subject.id}_${unit.id}`;
        const saved = localStorage.getItem(key);
        if (saved) {
          try {
            const parsed: ScoreRecord = JSON.parse(saved);
            srCorrect += parsed.correct;
            srTotal += parsed.total;
          } catch (e) {
            console.error(e);
          }
        }
      });
    });

    setStats({
      junior: {
        correct: jrCorrect,
        total: jrTotal,
        percent: jrTotal > 0 ? Math.round((jrCorrect / jrTotal) * 100) : 0
      },
      senior: {
        correct: srCorrect,
        total: srTotal,
        percent: srTotal > 0 ? Math.round((srCorrect / srTotal) * 100) : 0
      }
    });
  };

  // Toggle Dark mode
  const toggleTheme = () => {
    setTheme(prev => prev === "light" ? "dark" : "light");
  };

  // Handle routing helpers
  const navigateTo = (hash: string) => {
    window.location.hash = hash;
  };

  // Start a Quiz
  const startQuiz = async (school: "junior" | "senior", subject: "geography" | "history" | "civics", unitId: string, unitName: string) => {
    setSelectedSchool(school);
    setSelectedSubject(subject);
    setSelectedUnitId(unitId);
    setSelectedUnitName(unitName);
    setQuizLoading(true);
    navigateTo("#quiz");

    try {
      const res = await fetch(`/api/questions/${school}/${subject}/${unitId}`);
      if (res.ok) {
        const data: UnitData = await res.json();
        const normalized: Question[] = (data.questions || []).map((q: any) => {
          const correctAns = q.正解 || q.meaning || (q.choices && q.answer !== undefined ? q.choices[q.answer] : "");
          const incorrectAns = q.不正解 || (q.choices ? q.choices.filter((_: any, idx: number) => idx !== q.answer) : []);
          
          // Combine choices
          const combined = [correctAns, ...incorrectAns].filter((item) => item !== undefined && item !== null && item !== "");
          // Shuffle choices
          const shuffled = [...combined];
          for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
          }

          return {
            id: q.id || 1,
            問題: q.問題 || q.word || q.question || "",
            正解: correctAns,
            不正解: incorrectAns,
            choices: shuffled,
            meaning: correctAns, // compatibility
            word: q.問題 || q.word || q.question || "", // compatibility
            explanation: q.explanation || "",
            source: q.source || ""
          };
        });

        setQuizQuestions(normalized);
        setCurrentQuestionIdx(0);
        setSelectedAnswer(null);
        setIsAnswered(false);
        setQuizScore(0);
      } else {
        setQuizQuestions([]);
      }
    } catch (e) {
      console.error("Failed to load questions", e);
      setQuizQuestions([]);
    } finally {
      setQuizLoading(false);
    }
  };

  // Handle answer select
  const selectAnswer = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);

    const currentQ = quizQuestions[currentQuestionIdx];
    const isCorrect = currentQ.meaning !== undefined
      ? currentQ.choices[index] === currentQ.meaning
      : index === currentQ.answer;

    if (isCorrect) {
      setQuizScore(prev => prev + 1);
    }
  };

  // Handle next question
  const nextQuestion = () => {
    if (currentQuestionIdx + 1 < quizQuestions.length) {
      setCurrentQuestionIdx(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      // Quiz finished, save score
      const key = `${selectedSchool}_${selectedSubject}_${selectedUnitId}`;
      localStorage.setItem(key, JSON.stringify({
        correct: quizScore,
        total: quizQuestions.length
      }));
      calculateStats();
      navigateTo("#units");
    }
  };

  // Trigger Admin auth modal
  const handleAdminAuth = (e: FormEvent) => {
    e.preventDefault();
    if (adminPassword === "admin2024") {
      setIsAdminAuthenticated(true);
      setShowAdminModal(false);
      setAdminError("");
      setAdminPassword("");
      navigateTo("#admin");
    } else {
      setAdminError("パスワードが正しくありません。");
    }
  };

  // AI Update News
  const triggerAiNewsUpdate = async () => {
    setNewsUpdating(true);
    setAdminSuccessMsg("");
    try {
      const res = await fetch("/api/news/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: "admin2024" })
      });
      if (res.ok) {
        const resData = await res.json();
        if (resData.data) {
          setNews(resData.data);
        }
        if (resData.warning) {
          setAdminSuccessMsg(`✨ 時事問題ニュースを読み込みました。（${resData.warning}）`);
        } else {
          setAdminSuccessMsg("✨ AI時事問題ニュースの自動生成が完了しました！最新の重要トピックが反映されました。");
        }
      } else {
        const err = await res.json();
        setAdminError(err.error || "更新に失敗しました。");
      }
    } catch (e: any) {
      setAdminError("通信エラーが発生しました: " + e.message);
    } finally {
      setNewsUpdating(false);
    }
  };

  // Helper to reset score for a specific unit
  const resetUnitScore = (school: "junior" | "senior", subject: "geography" | "history" | "civics", unitId: string) => {
    const key = `${school}_${subject}_${unitId}`;
    localStorage.removeItem(key);
    calculateStats();
    // Simple state trigger to re-render
    setSelectedUnitId(prev => prev);
  };

  // Load admin unit questions
  const fetchAdminQuestions = async () => {
    if (!isAdminAuthenticated) return;
    try {
      setAdminLoading(true);
      setAdminSaveSuccess("");
      setAdminError("");
      const res = await fetch(`/api/questions/${adminSelectedSchool}/${adminSelectedSubject}/${adminSelectedUnitId}`);
      if (res.ok) {
        const data = await res.json();
        setAdminQuestions(data.questions || []);
        setAdminUnitName(data.unitName || "");
      } else {
        const err = await res.json();
        setAdminError(err.error || "問題の取得に失敗しました。");
      }
    } catch (e: any) {
      setAdminError("エラーが発生しました: " + e.message);
    } finally {
      setAdminLoading(false);
    }
  };

  // Trigger admin questions fetch on selection change
  useEffect(() => {
    fetchAdminQuestions();
  }, [adminSelectedSchool, adminSelectedSubject, adminSelectedUnitId, isAdminAuthenticated]);

  // Save admin unit questions
  const saveAdminQuestions = async () => {
    try {
      setAdminLoading(true);
      setAdminSaveSuccess("");
      setAdminError("");
      const res = await fetch(`/api/questions/${adminSelectedSchool}/${adminSelectedSubject}/${adminSelectedUnitId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          password: "admin2024",
          questions: adminQuestions,
          unitName: adminUnitName
        })
      });
      if (res.ok) {
        setAdminSaveSuccess("✨ 単元別問題をファイルに正常に保存しました！");
      } else {
        const err = await res.json();
        setAdminError(err.error || "保存に失敗しました。");
      }
    } catch (e: any) {
      setAdminError("保存中にエラーが発生しました: " + e.message);
    } finally {
      setAdminLoading(false);
    }
  };

  const handleAddQuestion = () => {
    const newId = adminQuestions.length > 0 ? Math.max(...adminQuestions.map(q => q.id)) + 1 : 1;
    setAdminQuestions([
      ...adminQuestions,
      {
        id: newId,
        question: "",
        choices: ["", "", "", ""],
        answer: 0,
        explanation: "",
        source: ""
      }
    ]);
  };

  const handleEditQuestionField = (index: number, field: keyof Question, value: any) => {
    const updated = [...adminQuestions];
    updated[index] = { ...updated[index], [field]: value } as Question;
    setAdminQuestions(updated);
  };

  const handleEditChoice = (qIndex: number, choiceIndex: number, val: string) => {
    const updated = [...adminQuestions];
    const choices = [...updated[qIndex].choices];
    choices[choiceIndex] = val;
    updated[qIndex] = { ...updated[qIndex], choices };
    setAdminQuestions(updated);
  };

  const handleDeleteQuestion = (index: number) => {
    const updated = adminQuestions.filter((_, i) => i !== index);
    setAdminQuestions(updated);
  };

  // School layout definitions
  const currentSubjects = selectedSchool === "junior" ? JUNIOR_SUBJECTS : SENIOR_SUBJECTS;
  const currentSubjectInfo = currentSubjects.find(s => s.id === selectedSubject) || currentSubjects[0];

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300 flex flex-col">
      
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white dark:bg-slate-900 border-b-4 border-slate-900 dark:border-slate-100 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <button 
            id="header-home-logo"
            onClick={() => navigateTo("#home")} 
            className="flex items-center gap-2 cursor-pointer group text-left"
          >
            <GraduationCap className="w-7 h-7 text-slate-900 dark:text-white group-hover:rotate-12 transition-transform" />
            <span className="font-serif italic font-extrabold text-2xl tracking-tight text-slate-900 dark:text-white">
              受験社会 一問一答
            </span>
          </button>

          <div className="flex items-center gap-3">
            {/* Dark mode switch */}
            <button
              id="theme-toggle-btn"
              onClick={toggleTheme}
              className="p-2 border-2 border-slate-900 dark:border-slate-100 bg-white dark:bg-slate-900 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.15)] focus:outline-none min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
              aria-label="ダークモード切り替え"
            >
              {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-yellow-500" />}
            </button>

            {/* Admin trigger */}
            <button
              id="admin-trigger-btn"
              onClick={() => {
                if (isAdminAuthenticated) {
                  navigateTo("#admin");
                } else {
                  setShowAdminModal(true);
                }
              }}
              className="p-2 border-2 border-slate-900 dark:border-slate-100 bg-white dark:bg-slate-900 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.15)] min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
              title="管理者メニュー"
            >
              🔧
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Arena */}
      <main className="flex-grow max-w-4xl w-full mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          
          {/* HOME SCREEN */}
          {currentHash === "#home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* Site Description Hero Card */}
              <div className="bg-white dark:bg-slate-900 p-8 rounded-none border-4 border-slate-900 dark:border-slate-100 text-center space-y-4 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.15)]">
                <div className="inline-flex p-3 bg-slate-100 dark:bg-slate-800 border-2 border-slate-900 dark:border-slate-100 text-slate-900 dark:text-white">
                  <Sparkles className="w-8 h-8 animate-pulse" />
                </div>
                <h1 className="text-2xl md:text-4xl font-serif italic font-black tracking-tight text-slate-900 dark:text-white">
                  中学受験・高校受験 社会科 一問一答
                </h1>
                <div className="w-20 h-1 bg-slate-900 dark:bg-white mx-auto my-2" />
                <p className="text-slate-700 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed text-sm md:text-base font-sans">
                  中学受験・高校受験に対応した社会科の一問一答学習サイトです。全問題が実際の過去問から収集されています。正解率が記録され、苦手分野の把握に役立ちます。
                </p>
              </div>

              {/* Current Events News Section */}
              <div className="bg-white dark:bg-slate-900 p-6 rounded-none border-2 border-slate-900 dark:border-slate-100 space-y-4 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.15)]">
                <div className="flex items-center justify-between border-b-2 border-slate-900 dark:border-slate-100 pb-3 flex-wrap gap-2">
                  <h2 className="text-lg font-serif italic font-black flex items-center gap-2 text-slate-900 dark:text-white">
                    <span>📰</span> 受験に出る時事ニュース
                  </h2>
                  <div className="flex bg-slate-100 dark:bg-slate-800 p-1 border border-slate-900 dark:border-slate-700">
                    <button
                      onClick={() => setNewsTab("junior")}
                      className={`px-3 py-1 text-xs font-mono font-bold transition-all cursor-pointer ${
                        newsTab === "junior"
                          ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                      }`}
                    >
                      中学受験向け
                    </button>
                    <button
                      onClick={() => setNewsTab("senior")}
                      className={`px-3 py-1 text-xs font-mono font-bold transition-all cursor-pointer ${
                        newsTab === "senior"
                          ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                      }`}
                    >
                      高校受験向け
                    </button>
                  </div>
                </div>

                {newsLoading ? (
                  <div className="py-6 text-center text-slate-400 animate-pulse flex items-center justify-center gap-2 font-mono">
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    <span>時事ニュースを読み込み中...</span>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {news[newsTab]?.length > 0 ? (
                      news[newsTab].map((item) => (
                        <div
                          key={item.id}
                          className="p-5 bg-slate-50 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 hover:border-slate-900 dark:hover:border-slate-100 transition-colors flex flex-col gap-2.5"
                        >
                          <div className="flex items-center justify-between flex-wrap gap-2 text-xs font-mono">
                            <span className="px-2 py-0.5 border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300">
                              {item.source || "NHK NEWS WEB"}
                            </span>
                            <span className="text-slate-400">
                              発表日: {item.date}
                            </span>
                          </div>
                          
                          <div className="space-y-1.5">
                            <h4 className="text-base md:text-lg font-bold font-sans text-slate-900 dark:text-white leading-tight">
                              {item.title || "時事ニュース"}
                            </h4>
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                              {item.summary}
                            </p>
                          </div>

                          {item.url && (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold px-3 py-1.5 border-2 border-slate-900 dark:border-slate-100 bg-white dark:bg-slate-900 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.15)] focus:outline-none cursor-pointer mt-1 w-fit"
                            >
                              <span>ニュース元で詳細を見る</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      ))
                    ) : (
                      <p className="text-center py-4 text-slate-500 text-sm">
                        時事ニュースはまだ登録されていません。🔧管理者メニューからAIに最新のトピックを生成させてください。
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* School Entrance Navigation Grid */}
              <div className="grid md:grid-cols-2 gap-8">
                {/* Junior High Prep Entry */}
                <div className="bg-white dark:bg-slate-900 p-6 rounded-none border-2 border-slate-900 dark:border-slate-100 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.15)] flex flex-col justify-between space-y-5">
                  <div className="space-y-2">
                    <div className="inline-flex p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border-2 border-slate-900 dark:border-slate-100">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-serif italic font-black text-slate-900 dark:text-white">中学受験 社会科</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-xs md:text-sm leading-relaxed">
                      地理（16単元）、歴史（20単元）、公民（9単元）の全45単元を完全網羅。詳細な過去問・記述問題の出典が含まれます。
                    </p>
                  </div>

                  {/* Summary progress bar */}
                  <div className="space-y-1 bg-slate-50 dark:bg-slate-950 p-4 rounded-none border-2 border-slate-200 dark:border-slate-800">
                    <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
                      <span>学習進捗度</span>
                      <span>{stats.junior.correct} / {stats.junior.total} 問 ({stats.junior.percent}%)</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-800 h-3 rounded-none border border-slate-300 dark:border-slate-700 overflow-hidden">
                      <div 
                        className="bg-slate-900 dark:bg-slate-100 h-full transition-all duration-500" 
                        style={{ width: `${stats.junior.percent}%` }}
                      />
                    </div>
                  </div>

                  <button
                    id="junior-entrance-btn"
                    onClick={() => {
                      setSelectedSchool("junior");
                      setSelectedSubject("geography");
                      navigateTo("#units");
                    }}
                    className="w-full py-3 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 rounded-none border-2 border-slate-900 dark:border-white font-bold transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.15)] hover:-translate-y-0.5 active:translate-y-0 active:shadow-none flex items-center justify-center gap-2 group cursor-pointer min-h-[44px]"
                  >
                    <span>中学受験学習を始める</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Senior High Prep Entry */}
                <div className="bg-white dark:bg-slate-900 p-6 rounded-none border-2 border-slate-900 dark:border-slate-100 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.15)] flex flex-col justify-between space-y-5">
                  <div className="space-y-2">
                    <div className="inline-flex p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border-2 border-slate-900 dark:border-slate-100">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-serif italic font-black text-slate-900 dark:text-white">高校受験 社会科</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-xs md:text-sm leading-relaxed">
                      地理（13単元）、歴史（14単元）、公民（9単元）の全36単元。都立日比谷や難関高の最新入試問題に対応。
                    </p>
                  </div>

                  {/* Summary progress bar */}
                  <div className="space-y-1 bg-slate-50 dark:bg-slate-950 p-4 rounded-none border-2 border-slate-200 dark:border-slate-800">
                    <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
                      <span>学習進捗度</span>
                      <span>{stats.senior.correct} / {stats.senior.total} 問 ({stats.senior.percent}%)</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-800 h-3 rounded-none border border-slate-300 dark:border-slate-700 overflow-hidden">
                      <div 
                        className="bg-slate-900 dark:bg-slate-100 h-full transition-all duration-500" 
                        style={{ width: `${stats.senior.percent}%` }}
                      />
                    </div>
                  </div>

                  <button
                    id="senior-entrance-btn"
                    onClick={() => {
                      setSelectedSchool("senior");
                      setSelectedSubject("geography");
                      navigateTo("#units");
                    }}
                    className="w-full py-3 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 rounded-none border-2 border-slate-900 dark:border-white font-bold transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.15)] hover:-translate-y-0.5 active:translate-y-0 active:shadow-none flex items-center justify-center gap-2 group cursor-pointer min-h-[44px]"
                  >
                    <span>高校受験学習を始める</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

            </motion.div>
          )}

          {/* UNIT LIST / SUBJECT SELECTOR */}
          {currentHash === "#units" && (
            <motion.div
              key="units"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 15 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Back to Home Header */}
              <div className="flex items-center justify-between flex-wrap gap-2">
                <button
                  onClick={() => navigateTo("#home")}
                  className="px-4 py-2 border-2 border-slate-900 dark:border-slate-100 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-none hover:bg-slate-100 dark:hover:bg-slate-800 transition-all shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.15)] flex items-center gap-2 text-xs font-mono font-bold min-h-[44px] cursor-pointer"
                >
                  <Home className="w-4 h-4" />
                  <span>ホームに戻る</span>
                </button>

                <div className="flex items-center gap-2 px-3 py-2 border-2 border-slate-900 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 rounded-none text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
                  <span>選択中:</span>
                  <span className="text-slate-900 dark:text-white">
                    {selectedSchool === "junior" ? "中学受験" : "高校受験"}
                  </span>
                </div>
              </div>

              {/* Subject Tabs */}
              <div className="grid grid-cols-3 gap-2 p-1 bg-white dark:bg-slate-900 rounded-none border-2 border-slate-900 dark:border-slate-100 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.15)]">
                {(["geography", "history", "civics"] as const).map((subjectId) => {
                  const isActive = selectedSubject === subjectId;
                  const label = subjectId === "geography" ? "地理" : subjectId === "history" ? "歴史" : "公民";
                  
                  return (
                    <button
                      key={subjectId}
                      onClick={() => setSelectedSubject(subjectId)}
                      className={`py-3 text-sm font-bold font-mono rounded-none transition-all cursor-pointer min-h-[44px] ${
                        isActive
                          ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Units Grid */}
              <div className="space-y-4">
                <h2 className="text-xl font-serif italic font-black flex items-center gap-2 text-slate-900 dark:text-white">
                  <BookOpen className="w-5 h-5 text-slate-900 dark:text-white" />
                  <span>{selectedSubject === "geography" ? "地理" : selectedSubject === "history" ? "歴史" : "公民"} の単元一覧</span>
                </h2>

                <div className="grid sm:grid-cols-2 gap-6">
                  {currentSubjectInfo.units.map((unit: UnitInfo, index: number) => {
                    const unitKey = `${selectedSchool}_${selectedSubject}_${unit.id}`;
                    const savedScore = localStorage.getItem(unitKey);
                    
                    let scoreRecord: ScoreRecord | null = null;
                    let percentage = 0;
                    if (savedScore) {
                      try {
                        scoreRecord = JSON.parse(savedScore);
                        if (scoreRecord && scoreRecord.total > 0) {
                          percentage = Math.round((scoreRecord.correct / scoreRecord.total) * 100);
                        }
                      } catch (e) {
                        console.error(e);
                      }
                    }

                    return (
                      <div
                        key={unit.id}
                        className="bg-white dark:bg-slate-900 p-5 rounded-none border-2 border-slate-900 dark:border-slate-100 flex flex-col justify-between hover:border-slate-700 dark:hover:border-slate-300 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.15)] transition-all space-y-4"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono font-bold text-slate-400">
                              単元 {String(index + 1).padStart(2, "0")}
                            </span>
                            {scoreRecord && (
                              <button
                                onClick={() => resetUnitScore(selectedSchool, selectedSubject, unit.id)}
                                className="text-[10px] font-mono text-rose-500 hover:text-rose-600 underline font-bold transition-colors min-w-[30px] min-h-[20px] cursor-pointer"
                                title="記録をリセット"
                              >
                                リセット
                              </button>
                            )}
                          </div>
                          <h3 className="font-serif italic font-black text-slate-900 dark:text-slate-100 text-sm md:text-base leading-tight">
                            {unit.name}
                          </h3>
                        </div>

                        {/* Progress Bar for Unit */}
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-mono font-bold">
                            <span className="text-slate-500 dark:text-slate-400">正解率</span>
                            <span className={scoreRecord ? "text-slate-900 dark:text-white" : "text-slate-400"}>
                              {scoreRecord ? `${scoreRecord.correct} / ${scoreRecord.total} (${percentage}%)` : "未挑戦"}
                            </span>
                          </div>
                          <div className="w-full bg-slate-200 dark:bg-slate-800 h-3 rounded-none border border-slate-300 dark:border-slate-700 overflow-hidden">
                            <div
                              className="h-full bg-slate-900 dark:bg-slate-100 transition-all duration-500"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>

                        {/* Start Quiz button */}
                        <button
                          onClick={() => startQuiz(selectedSchool, selectedSubject, unit.id, unit.name)}
                          className="w-full py-2.5 text-xs font-mono font-bold rounded-none border-2 border-slate-900 dark:border-white text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800 hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 transition-colors flex items-center justify-center gap-1 cursor-pointer min-h-[44px]"
                        >
                          <span>{scoreRecord ? "再挑戦する" : "学習を開始する"}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {/* QUIZ GAME ARENA */}
          {currentHash === "#quiz" && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-2xl mx-auto"
            >
              {quizLoading ? (
                <div className="py-20 text-center space-y-4">
                  <RefreshCw className="w-10 h-10 animate-spin mx-auto text-slate-900 dark:text-white" />
                  <p className="text-slate-500 dark:text-slate-400 font-mono font-bold">問題データを読み込み中...</p>
                </div>
              ) : quizQuestions.length === 0 ? (
                <div className="py-12 text-center space-y-4 bg-white dark:bg-slate-900 p-8 rounded-none border-2 border-slate-900 dark:border-slate-100 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
                  <AlertCircle className="w-12 h-12 text-slate-400 mx-auto" />
                  <h3 className="text-lg font-serif italic font-black">問題が用意されていません</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-sans">
                    現在この単元の問題を作成中です。単元一覧に戻ってください。
                  </p>
                  <button
                    onClick={() => navigateTo("#units")}
                    className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white border-2 border-slate-900 rounded-none text-xs font-mono font-bold shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 active:translate-y-0 active:shadow-none transition-all min-h-[44px] cursor-pointer"
                  >
                    単元一覧に戻る
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Progress Header */}
                  <div className="bg-white dark:bg-slate-900 px-4 py-3 rounded-none border-2 border-slate-900 dark:border-slate-100 flex items-center justify-between shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.15)]">
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-mono font-bold uppercase text-slate-400">
                        {selectedSchool === "junior" ? "中学受験" : "高校受験"} • {selectedSubject === "geography" ? "地理" : selectedSubject === "history" ? "歴史" : "公民"}
                      </span>
                      <h2 className="text-sm md:text-base font-serif italic font-black text-slate-900 dark:text-white leading-tight">
                        {selectedUnitName}
                      </h2>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-mono font-bold text-slate-400 block">進捗</span>
                      <span className="text-sm md:text-base font-black font-mono text-slate-900 dark:text-white">
                        {currentQuestionIdx + 1} <span className="text-xs text-slate-400 font-normal">/</span> {quizQuestions.length} 問目
                      </span>
                    </div>
                  </div>

                  {/* Question Main Card */}
                  <div className="bg-white dark:bg-slate-900 p-6 rounded-none border-2 border-slate-900 dark:border-slate-100 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.15)] space-y-5">
                    {/* Out of Past Paper Tag */}
                    {quizQuestions[currentQuestionIdx].source && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-slate-100 text-xs font-mono font-bold rounded-none border-2 border-slate-900 dark:border-slate-300">
                        <Award className="w-3.5 h-3.5 text-slate-900 dark:text-white" />
                        <span>出典: {quizQuestions[currentQuestionIdx].source}</span>
                      </div>
                    )}

                    {/* Question Statement */}
                    <h3 className="text-base md:text-xl font-serif italic font-black text-slate-900 dark:text-white leading-relaxed">
                      {quizQuestions[currentQuestionIdx].word || quizQuestions[currentQuestionIdx].question}
                    </h3>

                    {/* Choices Grid */}
                    <div className="space-y-3">
                      {quizQuestions[currentQuestionIdx].choices.map((choice, index) => {
                        const isCorrect = quizQuestions[currentQuestionIdx].meaning !== undefined
                          ? choice === quizQuestions[currentQuestionIdx].meaning
                          : index === quizQuestions[currentQuestionIdx].answer;
                        const isChosen = index === selectedAnswer;

                        let choiceClass = "border-2 border-slate-900 dark:border-slate-300 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.1)]";
                        
                        if (isAnswered) {
                          if (isCorrect) {
                            choiceClass = "border-2 border-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-900 dark:text-emerald-400 shadow-[3px_3px_0px_0px_rgba(16,185,129,1)]";
                          } else if (isChosen) {
                            choiceClass = "border-2 border-rose-600 bg-rose-50 dark:bg-rose-950/20 text-rose-900 dark:text-rose-400 shadow-[3px_3px_0px_0px_rgba(244,63,94,1)]";
                          } else {
                            choiceClass = "opacity-40 border-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-400 shadow-none";
                          }
                        }

                        return (
                          <button
                            key={index}
                            onClick={() => selectAnswer(index)}
                            disabled={isAnswered}
                            className={`w-full p-4 text-left text-sm md:text-base font-bold rounded-none transition-all flex items-center justify-between group cursor-pointer min-h-[44px] ${choiceClass}`}
                          >
                            <span>{choice}</span>
                            {isAnswered && isCorrect && <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 ml-2 animate-bounce" />}
                            {isAnswered && isChosen && !isCorrect && <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0 ml-2" />}
                          </button>
                        );
                      })}
                    </div>

                    {/* Immediate Explanation Card */}
                    {isAnswered && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="pt-5 border-t-2 border-slate-900 dark:border-slate-100 space-y-3 overflow-hidden"
                      >
                        <div className="flex items-center gap-1.5 text-sm font-mono font-bold text-slate-900 dark:text-white">
                          {(selectedAnswer !== null && (quizQuestions[currentQuestionIdx].meaning !== undefined
                            ? quizQuestions[currentQuestionIdx].choices[selectedAnswer] === quizQuestions[currentQuestionIdx].meaning
                            : selectedAnswer === quizQuestions[currentQuestionIdx].answer)) ? (
                            <span className="text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                              <CheckCircle className="w-4 h-4" /> 正解！
                            </span>
                          ) : (
                            <span className="text-rose-700 dark:text-rose-400 flex items-center gap-1">
                              <XCircle className="w-4 h-4" /> 不正解
                            </span>
                          )}
                          <span>• 解説</span>
                        </div>
                        <p className="text-xs md:text-sm text-slate-800 dark:text-slate-200 leading-relaxed bg-slate-50 dark:bg-slate-950 p-4 border-2 border-slate-900 dark:border-slate-700 rounded-none font-sans">
                          {quizQuestions[currentQuestionIdx].explanation}
                        </p>

                        <button
                          onClick={nextQuestion}
                          className="w-full mt-2 py-3 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 rounded-none border-2 border-slate-900 dark:border-white font-mono font-bold transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.15)] hover:-translate-y-0.5 active:translate-y-0 active:shadow-none flex items-center justify-center gap-1.5 cursor-pointer min-h-[44px]"
                        >
                          <span>
                            {currentQuestionIdx + 1 === quizQuestions.length ? "結果を記録して戻る" : "次の問題へ"}
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </motion.div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* ADMIN PORTAL PANEL */}
          {currentHash === "#admin" && (
            <motion.div
              key="admin"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-2xl mx-auto space-y-6"
            >
              <div className="flex items-center justify-between flex-wrap gap-4">
                <h2 className="text-xl md:text-2xl font-serif italic font-black flex items-center gap-2 text-slate-900 dark:text-white">
                  <span>🔧</span> 時事問題管理ダッシュボード
                </h2>
                <button
                  onClick={() => navigateTo("#home")}
                  className="px-4 py-2 border-2 border-slate-900 dark:border-slate-100 bg-white dark:bg-slate-900 hover:bg-slate-100 text-slate-900 dark:text-white font-mono font-bold text-xs rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.15)] min-h-[44px] cursor-pointer"
                >
                  管理画面を閉じる
                </button>
              </div>

              {!isAdminAuthenticated ? (
                <div className="bg-white dark:bg-slate-900 p-6 rounded-none border-2 border-slate-900 dark:border-slate-100 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-4">
                  <p className="text-slate-600 dark:text-slate-400 text-sm font-sans leading-relaxed">
                    管理画面へのアクセスには認証が必要です。
                  </p>
                  <button
                    onClick={() => setShowAdminModal(true)}
                    className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-100 dark:hover:bg-white dark:text-slate-900 rounded-none border-2 border-slate-900 font-mono font-bold shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.15)] hover:-translate-y-0.5 active:translate-y-0 active:shadow-none transition-all min-h-[44px] cursor-pointer"
                  >
                    ログインする
                  </button>
                </div>
              ) : (
                <div className="bg-white dark:bg-slate-900 p-6 rounded-none border-2 border-slate-900 dark:border-slate-100 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-lg font-serif italic font-black text-slate-900 dark:text-white">📰 受験社会 時事ニュース自動更新</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-xs md:text-sm leading-relaxed">
                      Gemini AI 3.5 を呼び出し、最新の「NHK NEWS WEB」から中学受験および高校受験社会科に出題される可能性の高いトピックを自動要約して、時事問題セクションを安全に書き換えます。
                    </p>
                  </div>

                  <div className="p-4 bg-slate-50 dark:bg-slate-950 border-2 border-slate-900 dark:border-slate-800 rounded-none space-y-2">
                    <h4 className="text-sm font-mono font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-slate-900 dark:text-white" /> 実行されるAIプロンプト内容
                    </h4>
                    <pre className="text-xs text-slate-700 dark:text-slate-400 whitespace-pre-wrap leading-relaxed font-mono">
{`あなたは中学受験・高校受験の社会科時事問題集を毎年編集している編集者です。
まず、NHK NEWS WEBに掲載されているニュースのうち、現在時点で公開されている最新の記事から確認してください。
【最新性に関するルール】
・必ず現在時点で公開されている最新ニュースを優先してください。
・同じテーマで複数の記事がある場合は、掲載日または更新日が最も新しい記事を採用してください。
・古い記事や過去に既に話題となった記事ではなく、最新の情報に更新された記事を優先してください。
・受験での重要度が同程度であれば、必ず掲載日または更新日が新しい記事を優先してください。
・最新ニュースの中に受験向きの記事が十分にある場合は、古い記事を選択しないでください。
・dateには必ず記事の掲載日または更新日（YYYY-MM-DD）を設定してください。
そのうえで、以下の優先順位でニュースを評価してください。
【最優先】
・国際情勢
・日本の政治
・選挙
・法律改正
・経済
・円安・物価
・少子高齢化
・環境問題
・防災
・エネルギー
・科学技術
・宇宙開発
・世界遺産
・ノーベル賞
・SDGs
【次点】
・教育
・医療
・地方創生
・農業
・水産業
・貿易
【除外】
・芸能
・スポーツ
・事件・事故（防災・安全保障・社会制度に関するものを除く）
・企業の個別決算
・新商品の発表
・SNSやインターネット上の話題
・ゴシップ
・天気予報のみの記事
各ニュースについて、以下の観点を内部で評価してください（評価結果は出力しない）。
・最新性
・教科書との関連性
・入試で出題しやすいか
・社会的影響の大きさ
・数か月後でも重要か
・背景知識を問えるか
最新性を満たしたニュースの中から総合評価が最も高いものを選んでください。
【中学受験向け】
・2件選択してください。
・小学校高学年が理解できる表現を使用してください。
・地理・公民・環境・国際理解・防災を中心に選んでください。
【高校受験向け】
・2件選択してください。
- 公民・政治・経済・国際情勢・科学技術・環境など幅広い分野から選んでください。
・背景や社会への影響が理解できる内容にしてください。
各要約は40～80文字程度で`}
                    </pre>
                  </div>

                  {adminSuccessMsg && (
                    <div className="p-4 bg-emerald-50 border-2 border-emerald-600 text-emerald-900 dark:bg-emerald-950/20 dark:border-emerald-500 dark:text-emerald-400 rounded-none text-sm font-bold font-mono flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <span>{adminSuccessMsg}</span>
                    </div>
                  )}

                  {adminError && (
                    <div className="p-4 bg-rose-50 border-2 border-rose-600 text-rose-900 dark:bg-rose-950/20 dark:border-rose-500 dark:text-rose-400 rounded-none text-sm font-bold font-mono flex items-start gap-2">
                      <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <span>{adminError}</span>
                    </div>
                  )}

                  <div className="pt-4 border-t-2 border-slate-900 dark:border-slate-700 flex justify-end">
                    <button
                      onClick={triggerAiNewsUpdate}
                      disabled={newsUpdating}
                      className="px-6 py-3 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 dark:disabled:bg-slate-800 text-white dark:bg-slate-100 dark:hover:bg-white dark:text-slate-900 border-2 border-slate-900 rounded-none font-mono font-bold transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.15)] hover:-translate-y-0.5 active:translate-y-0 active:shadow-none flex items-center gap-2 cursor-pointer min-h-[44px]"
                    >
                      {newsUpdating ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>AIによる最新ニュース収集＆要約中...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          <span>時事問題をAIで最新に更新</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t-4 border-slate-900 dark:border-slate-100 py-8 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
            © 2026 受験社会一問一答システム. All rights reserved. Actual past papers prep application.
          </p>
          <div className="flex items-center gap-4 text-xs font-mono font-black text-slate-900 dark:text-slate-100">
            <button onClick={() => navigateTo("#home")} className="hover:underline min-h-[30px] cursor-pointer">ホーム</button>
            <button 
              onClick={() => {
                setSelectedSchool("junior");
                setSelectedSubject("geography");
                navigateTo("#units");
              }} 
              className="hover:underline min-h-[30px] cursor-pointer"
            >
              中学受験地理
            </button>
            <button 
              onClick={() => {
                setSelectedSchool("senior");
                setSelectedSubject("geography");
                navigateTo("#units");
              }} 
              className="hover:underline min-h-[30px] cursor-pointer"
            >
              高校受験地理
            </button>
          </div>
        </div>
      </footer>

      {/* Admin Authorization Password Modal */}
      <AnimatePresence>
        {showAdminModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowAdminModal(false);
                setAdminError("");
              }}
              className="fixed inset-0 bg-slate-950"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white dark:bg-slate-900 rounded-none border-4 border-slate-900 dark:border-slate-100 p-6 w-full max-w-sm relative z-10 shadow-[10px_10px_0px_0px_rgba(15,23,42,1)] dark:shadow-[10px_10px_0px_0px_rgba(255,255,255,0.15)] space-y-5"
            >
              <div className="text-center space-y-1">
                <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border-2 border-slate-900 rounded-none flex items-center justify-center mx-auto mb-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <Lock className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-serif italic font-black text-slate-900 dark:text-white">管理者認証</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
                  時事ニュース更新機能へ進むためにパスワードを入力してください。
                </p>
              </div>

              <form onSubmit={handleAdminAuth} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 block">
                    管理者パスワード (初期値: admin2024)
                  </label>
                  <input
                    type="password"
                    required
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-none border-2 border-slate-900 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-mono text-sm focus:outline-none focus:border-slate-950 min-h-[44px]"
                    placeholder="パスワードを入力してください"
                    autoFocus
                  />
                  {adminError && (
                    <p className="text-xs text-rose-600 font-bold font-mono">{adminError}</p>
                  )}
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAdminModal(false);
                      setAdminError("");
                    }}
                    className="w-1/2 py-2.5 rounded-none text-xs font-mono font-bold border-2 border-slate-900 dark:border-slate-700 text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-950 transition-colors min-h-[44px] cursor-pointer"
                  >
                    キャンセル
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 py-2.5 rounded-none text-xs font-mono font-bold bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-100 dark:hover:bg-white dark:text-slate-900 border-2 border-slate-900 dark:border-white transition-colors min-h-[44px] cursor-pointer"
                  >
                    ログイン
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
