/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Brain, 
  Users, 
  ArrowRight, 
  ArrowLeft, 
  RefreshCcw, 
  ExternalLink,
  ShieldAlert,
  ChevronRight,
  CheckCircle2,
  Activity,
  Smile,
  Zap
} from 'lucide-react';

// --- Types & Data ---

type TestType = 'PHQ9' | 'MBTI' | 'BIG5' | 'GAD7' | 'ADHD' | 'PSS';

interface Question {
  id: number;
  text: string;
  category?: string;
  options: { text: string; value: any }[];
}

const TESTS: Record<TestType, { title: string; description: string; icon: any; color: string; questions: Question[] }> = {
  PHQ9: {
    title: "Tes Tingkat Depresi (PHQ-9)",
    description: "Skrining awal untuk mengukur tingkat gejala depresi dalam 2 minggu terakhir.",
    icon: Heart,
    color: "bg-rose-100 text-rose-600",
    questions: [
      { id: 1, text: "Kurang berminat atau bergairah dalam melakukan sesuatu", options: [{ text: "Tidak pernah", value: 0 }, { text: "Beberapa hari", value: 1 }, { text: "Lebih dari seminggu", value: 2 }, { text: "Hampir setiap hari", value: 3 }] },
      { id: 2, text: "Merasa sedih, muram, atau putus asa", options: [{ text: "Tidak pernah", value: 0 }, { text: "Beberapa hari", value: 1 }, { text: "Lebih dari seminggu", value: 2 }, { text: "Hampir setiap hari", value: 3 }] },
      { id: 3, text: "Sulit tidur, sering terbangun, atau terlalu banyak tidur", options: [{ text: "Tidak pernah", value: 0 }, { text: "Beberapa hari", value: 1 }, { text: "Lebih dari seminggu", value: 2 }, { text: "Hampir setiap hari", value: 3 }] },
      { id: 4, text: "Merasa lelah atau kurang bertenaga", options: [{ text: "Tidak pernah", value: 0 }, { text: "Beberapa hari", value: 1 }, { text: "Lebih dari seminggu", value: 2 }, { text: "Hampir setiap hari", value: 3 }] },
      { id: 5, text: "Kurang nafsu makan atau terlalu banyak makan", options: [{ text: "Tidak pernah", value: 0 }, { text: "Beberapa hari", value: 1 }, { text: "Lebih dari seminggu", value: 2 }, { text: "Hampir setiap hari", value: 3 }] },
      { id: 6, text: "Kurang percaya diri atau merasa gagal", options: [{ text: "Tidak pernah", value: 0 }, { text: "Beberapa hari", value: 1 }, { text: "Lebih dari seminggu", value: 2 }, { text: "Hampir setiap hari", value: 3 }] },
      { id: 7, text: "Sulit berkonsentrasi pada hal-hal yang dilakukan", options: [{ text: "Tidak pernah", value: 0 }, { text: "Beberapa hari", value: 1 }, { text: "Lebih dari seminggu", value: 2 }, { text: "Hampir setiap hari", value: 3 }] },
      { id: 8, text: "Bergerak atau berbicara sangat lambat, atau sebaliknya merasa gelisah", options: [{ text: "Tidak pernah", value: 0 }, { text: "Beberapa hari", value: 1 }, { text: "Lebih dari seminggu", value: 2 }, { text: "Hampir setiap hari", value: 3 }] },
      { id: 9, text: "Pikiran untuk menyakiti diri sendiri atau mati", options: [{ text: "Tidak pernah", value: 0 }, { text: "Beberapa hari", value: 1 }, { text: "Lebih dari seminggu", value: 2 }, { text: "Hampir setiap hari", value: 3 }] },
    ]
  },
  GAD7: {
    title: "Tes Kecemasan (GAD-7)",
    description: "Skrining untuk mengukur tingkat kecemasan umum dalam 2 minggu terakhir.",
    icon: Activity,
    color: "bg-orange-100 text-orange-600",
    questions: [
      { id: 1, text: "Merasa gugup, cemas, atau gelisah", options: [{ text: "Tidak pernah", value: 0 }, { text: "Beberapa hari", value: 1 }, { text: "Lebih dari seminggu", value: 2 }, { text: "Hampir setiap hari", value: 3 }] },
      { id: 2, text: "Tidak mampu menghentikan atau mengendalikan kekhawatiran", options: [{ text: "Tidak pernah", value: 0 }, { text: "Beberapa hari", value: 1 }, { text: "Lebih dari seminggu", value: 2 }, { text: "Hampir setiap hari", value: 3 }] },
      { id: 3, text: "Terlalu mengkhawatirkan berbagai hal", options: [{ text: "Tidak pernah", value: 0 }, { text: "Beberapa hari", value: 1 }, { text: "Lebih dari seminggu", value: 2 }, { text: "Hampir setiap hari", value: 3 }] },
      { id: 4, text: "Kesulitan untuk bersantai", options: [{ text: "Tidak pernah", value: 0 }, { text: "Beberapa hari", value: 1 }, { text: "Lebih dari seminggu", value: 2 }, { text: "Hampir setiap hari", value: 3 }] },
      { id: 5, text: "Sangat gelisah sehingga sulit untuk duduk diam", options: [{ text: "Tidak pernah", value: 0 }, { text: "Beberapa hari", value: 1 }, { text: "Lebih dari seminggu", value: 2 }, { text: "Hampir setiap hari", value: 3 }] },
      { id: 6, text: "Menjadi mudah gusar atau jengkel", options: [{ text: "Tidak pernah", value: 0 }, { text: "Beberapa hari", value: 1 }, { text: "Lebih dari seminggu", value: 2 }, { text: "Hampir setiap hari", value: 3 }] },
      { id: 7, text: "Merasa takut seolah-olah sesuatu yang buruk akan terjadi", options: [{ text: "Tidak pernah", value: 0 }, { text: "Beberapa hari", value: 1 }, { text: "Lebih dari seminggu", value: 2 }, { text: "Hampir setiap hari", value: 3 }] },
    ]
  },
  MBTI: {
    title: "Tes Kepribadian (MBTI-Style)",
    description: "Kenali kecenderungan caramu berinteraksi dan memproses informasi.",
    icon: Brain,
    color: "bg-sage-100 text-emerald-600",
    questions: [
      { id: 1, text: "Setelah seharian bekerja, Anda lebih suka...", category: 'EI', options: [{ text: "Bergaul dengan teman-teman (Extrovert)", value: 'E' }, { text: "Menyendiri dengan buku/film (Introvert)", value: 'I' }] },
      { id: 2, text: "Saat berinteraksi di pesta, Anda cenderung...", category: 'EI', options: [{ text: "Memulai percakapan dengan orang asing", value: 'E' }, { text: "Menunggu orang lain menyapa Anda", value: 'I' }] },
      { id: 3, text: "Saat mengerjakan tugas, Anda lebih suka...", category: 'SN', options: [{ text: "Fokus pada detail nyata (Sensing)", value: 'S' }, { text: "Melihat gambaran besar masa depan (Intuition)", value: 'N' }] },
      { id: 4, text: "Anda lebih menghargai...", category: 'SN', options: [{ text: "Pengalaman praktis dan fakta", value: 'S' }, { text: "Imajinasi dan kemungkinan baru", value: 'N' }] },
      { id: 5, text: "Dalam mengambil keputusan, Anda lebih mengandalkan...", category: 'TF', options: [{ text: "Logika dan keadilan objektif (Thinking)", value: 'T' }, { text: "Harmoni dan nilai-nilai orang lain (Feeling)", value: 'F' }] },
      { id: 6, text: "Saat orang lain bercerita masalah, reaksi Anda...", category: 'TF', options: [{ text: "Mencoba mencarikan solusi logis", value: 'T' }, { text: "Mencoba memberikan simpati emosional", value: 'F' }] },
      { id: 7, text: "Gaya hidup Anda cenderung lebih...", category: 'JP', options: [{ text: "Terencana dan terstruktur (Judging)", value: 'J' }, { text: "Fleksibel dan spontan (Perceiving)", value: 'P' }] },
      { id: 8, text: "Dalam perjalanan, Anda lebih suka...", category: 'JP', options: [{ text: "Membuat jadwal kegiatan yang pasti", value: 'J' }, { text: "Berjalan tanpa rencana khusus", value: 'P' }] },
    ]
  },
  ADHD: {
    title: "Skrining ADHD Dewasa",
    description: "Asesmen singkat untuk melihat tanda-tanda gangguan konsentrasi atau hiperaktif.",
    icon: Zap,
    color: "bg-purple-100 text-purple-600",
    questions: [
      { id: 1, text: "Seberapa sering Anda kesulitan berkonsentrasi pada detail kecil?", options: [{ text: "Tidak pernah", value: 0 }, { text: "Jarang", value: 1 }, { text: "Kadang-kadang", value: 2 }, { text: "Sering", value: 3 }, { text: "Sangat Sering", value: 4 }] },
      { id: 2, text: "Seberapa sering Anda menunda-nunda tugas yang rumit?", options: [{ text: "Tidak pernah", value: 0 }, { text: "Jarang", value: 1 }, { text: "Kadang-kadang", value: 2 }, { text: "Sering", value: 3 }, { text: "Sangat Sering", value: 4 }] },
      { id: 3, text: "Seberapa sering Anda merasa gelisah atau tidak bisa diam?", options: [{ text: "Tidak pernah", value: 0 }, { text: "Jarang", value: 1 }, { text: "Kadang-kadang", value: 2 }, { text: "Sering", value: 3 }, { text: "Sangat Sering", value: 4 }] },
    ]
  },
  BIG5: {
    title: "Kepribadian Big Five (OCEAN)",
    description: "Analisis kepribadian mendalam berdasarkan 5 dimensi utama psikologi modern.",
    icon: Smile,
    color: "bg-blue-100 text-blue-600",
    questions: [
      { id: 1, text: "E (Extraversion): Saya suka berada di tengah keramaian.", options: [{ text: "Sangat Tidak Setuju", value: 1 }, { text: "Tidak Setuju", value: 2 }, { text: "Netral", value: 3 }, { text: "Setuju", value: 4 }, { text: "Sangat Setuju", value: 5 }] },
      { id: 2, text: "N (Neuroticism): Saya mudah merasa stres, cemas, atau khawatir.", options: [{ text: "Sangat Tidak Setuju", value: 1 }, { text: "Tidak Setuju", value: 2 }, { text: "Netral", value: 3 }, { text: "Setuju", value: 4 }, { text: "Sangat Setuju", value: 5 }] },
      { id: 3, text: "O (Openness): Saya selalu mencari pengalaman dan ide baru.", options: [{ text: "Sangat Tidak Setuju", value: 1 }, { text: "Tidak Setuju", value: 2 }, { text: "Netral", value: 3 }, { text: "Setuju", value: 4 }, { text: "Sangat Setuju", value: 5 }] },
      { id: 4, text: "C (Conscientiousness): Saya orang yang teratur dan disiplin.", options: [{ text: "Sangat Tidak Setuju", value: 1 }, { text: "Tidak Setuju", value: 2 }, { text: "Netral", value: 3 }, { text: "Setuju", value: 4 }, { text: "Sangat Setuju", value: 5 }] },
      { id: 5, text: "A (Agreeableness): Saya peduli dan berempati pada orang lain.", options: [{ text: "Sangat Tidak Setuju", value: 1 }, { text: "Tidak Setuju", value: 2 }, { text: "Netral", value: 3 }, { text: "Setuju", value: 4 }, { text: "Sangat Setuju", value: 5 }] },
    ]
  },
  PSS: {
    title: "Tingkat Stres (PSS-10)",
    description: "Mengukur seberapa stres hidup Anda dalam sebulan terakhir.",
    icon: ShieldAlert,
    color: "bg-slate-200 text-slate-700",
    questions: [
      { id: 1, text: "Seberapa sering Anda merasa kesal karena sesuatu yang tak terduga?", options: [{ text: "Tidak Pernah", value: 0 }, { text: "Jarang", value: 1 }, { text: "Kadang", value: 2 }, { text: "Sering", value: 3 }, { text: "Hampir Selalu", value: 4 }] },
      { id: 2, text: "Seberapa sering Anda merasa tidak mampu mengendalikan hal penting?", options: [{ text: "Tidak Pernah", value: 0 }, { text: "Jarang", value: 1 }, { text: "Kadang", value: 2 }, { text: "Sering", value: 3 }, { text: "Hampir Selalu", value: 4 }] },
      { id: 3, text: "Seberapa sering Anda merasa gugup dan tertekan (stressed)?", options: [{ text: "Tidak Pernah", value: 0 }, { text: "Jarang", value: 1 }, { text: "Kadang", value: 2 }, { text: "Sering", value: 3 }, { text: "Hampir Selalu", value: 4 }] },
    ]
  }
};

// --- Components ---

const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`p-6 rounded-3xl glass shadow-sm hover:shadow-md transition-shadow duration-300 ${className}`}>
    {children}
  </div>
);

const ProgressBar = ({ current, total }: { current: number; total: number }) => (
  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
    <motion.div 
      initial={{ width: 0 }}
      animate={{ width: `${(current / total) * 100}%` }}
      className="bg-emerald-400 h-full"
    />
  </div>
);

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = "",
  disabled = false 
}: { 
  children: React.ReactNode; 
  onClick?: () => void; 
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  disabled?: boolean;
}) => {
  const variants = {
    primary: "bg-emerald-500 text-white hover:bg-emerald-600 shadow-emerald-200",
    secondary: "bg-blue-500 text-white hover:bg-blue-600 shadow-blue-200",
    outline: "border-2 border-slate-200 text-slate-600 hover:bg-slate-50"
  };

  return (
    <button 
      disabled={disabled}
      onClick={onClick}
      className={`px-8 py-3 rounded-full font-medium transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default function App() {
  const [view, setView] = useState<'home' | 'quiz' | 'result'>('home');
  const [activeTest, setActiveTest] = useState<TestType | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<any[]>([]);

  const startTest = (type: TestType) => {
    setActiveTest(type);
    setCurrentIndex(0);
    setAnswers([]);
    setView('quiz');
  };

  const handleAnswer = (value: any) => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = value;
    setAnswers(newAnswers);
    
    if (currentIndex < TESTS[activeTest!].questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setView('result');
    }
  };

  const goBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      setView('home');
      setActiveTest(null);
    }
  };

  const calculatePHQ9 = () => {
    const score = answers.reduce((a, b) => a + b, 0);
    const maxScore = TESTS.PHQ9.questions.length * 3;
    const percentage = Math.round((score / maxScore) * 100);
    let resultData = { label: "", desc: "", color: "" };

    if (score <= 4) resultData = { label: "Minimal (Normal)", desc: "Anda tidak menunjukkan gejala depresi yang signifikan.", color: "text-emerald-500" };
    else if (score <= 9) resultData = { label: "Ringan", desc: "Gejala depresi ringan. Disarankan untuk memantau kondisi Anda.", color: "text-blue-500" };
    else if (score <= 14) resultData = { label: "Sedang", desc: "Menunjukkan gejala depresi sedang. Sebaiknya konsultasikan dengan profesional.", color: "text-amber-500" };
    else if (score <= 19) resultData = { label: "Cukup Berat", desc: "Gejala depresi yang cukup kuat. Sangat disarankan mencari bantuan medis.", color: "text-orange-500" };
    else resultData = { label: "Berat", desc: "Gejala depresi berat. Segera hubungi tenaga profesional kesehatan mental.", color: "text-rose-600" };

    return { ...resultData, score, percentage, breakdown: [`Skor Akumulasi: ${score} dari ${maxScore}`, `Indikator Intensitas: ${percentage}%`] };
  };

  const calculateGAD7 = () => {
    const score = answers.reduce((a, b) => a + b, 0);
    const maxScore = TESTS.GAD7.questions.length * 3;
    const percentage = Math.round((score / maxScore) * 100);
    let resultData = { label: "", desc: "", color: "" };

    if (score <= 4) resultData = { label: "Kecemasan Minimal", desc: "Tingkat kecemasan Anda berada dalam batas normal.", color: "text-emerald-500" };
    else if (score <= 9) resultData = { label: "Kecemasan Ringan", desc: "Anda merasa agak cemas. Cobalah teknik relaksasi ringan.", color: "text-blue-500" };
    else if (score <= 14) resultData = { label: "Kecemasan Sedang", desc: "Gejala kecemasan cukup terasa dan mungkin mengganggu aktivitas.", color: "text-amber-500" };
    else resultData = { label: "Kecemasan Berat", desc: "Tingkat kecemasan tinggi. Disarankan berkonsultasi dengan psikolog.", color: "text-rose-600" };

    return { ...resultData, score, percentage, breakdown: [`Skor: ${score} / ${maxScore}`, `Tingkat Stres Pikiran: ${percentage}%`] };
  };

  const calculateMBTI = () => {
    const counts: Record<string, number> = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    answers.forEach(val => { counts[val]++; });
    
    const type = [
      counts.E >= counts.I ? 'E' : 'I',
      counts.S >= counts.N ? 'S' : 'N',
      counts.T >= counts.F ? 'T' : 'F',
      counts.J >= counts.P ? 'J' : 'P'
    ].join("");

    const breakdown = [
      `Extrovert: ${Math.round((counts.E / (counts.E + counts.I || 1)) * 100)}% vs Introvert: ${Math.round((counts.I / (counts.E + counts.I || 1)) * 100)}%`,
      `Sensing: ${Math.round((counts.S / (counts.S + counts.N || 1)) * 100)}% vs Intuition: ${Math.round((counts.N / (counts.S + counts.N || 1)) * 100)}%`,
      `Thinking: ${Math.round((counts.T / (counts.T + counts.F || 1)) * 100)}% vs Feeling: ${Math.round((counts.F / (counts.T + counts.F || 1)) * 100)}%`,
      `Judging: ${Math.round((counts.J / (counts.J + counts.P || 1)) * 100)}% vs Perceiving: ${Math.round((counts.P / (counts.J + counts.P || 1)) * 100)}%`
    ];

    return { label: type, desc: `Tipe kepribadian Anda adalah ${type}. Pahami bagaimana Anda berinteraksi dengan dunia.`, color: "text-emerald-600", breakdown };
  };

  const calculateBIG5 = () => {
    const labels = ['Extraversion', 'Neuroticism', 'Openness', 'Conscientiousness', 'Agreeableness'];
    const breakdown = answers.map((val, i) => `${labels[i]}: ${Math.round((val / 5) * 100)}%`);
    return { label: "Profil OCEAN", desc: "Berikut adalah peta 5 dimensi utama kepribadian Anda.", color: "text-blue-600", breakdown };
  };

  const calculateADHD = () => {
    const score = answers.reduce((a, b) => a + b, 0);
    const percentage = Math.round((score / 12) * 100);
    return { label: score >= 6 ? "Probabilitas ADHD Tinggi" : "Probabilitas Rendah", desc: "Hasil ini menunjukkan kecenderungan hiperaktivitas atau defisit atensi.", color: score >= 6 ? "text-purple-600" : "text-emerald-500", breakdown: [`Skor Fokus: ${100 - percentage}%`, `Skor Impulsivitas: ${percentage}%`] };
  };

  const calculatePSS = () => {
    const score = answers.reduce((a, b) => a + b, 0);
    const percentage = Math.round((score / 12) * 100);
    return { label: score >= 8 ? "Stres Tinggi" : "Stres Terkendali", desc: "Skala ini mengukur persepsi Anda terhadap tekanan hidup sebulan terakhir.", color: score >= 8 ? "text-amber-600" : "text-emerald-500", breakdown: [`Beban Pikiran: ${percentage}%`, `Kontrol Diri: ${100 - percentage}%`] };
  };

  const result = useMemo(() => {
    if (activeTest === 'PHQ9') return calculatePHQ9();
    if (activeTest === 'GAD7') return calculateGAD7();
    if (activeTest === 'MBTI') return calculateMBTI();
    if (activeTest === 'BIG5') return calculateBIG5();
    if (activeTest === 'ADHD') return calculateADHD();
    return calculatePSS();
  }, [view]);

  return (
    <div className="min-h-screen healing-gradient flex flex-col">
      <header className="py-6 px-4 md:px-8 flex justify-between items-center border-b border-black/5 bg-white/20 backdrop-blur-sm sticky top-0 z-50">
        <div className="flex items-center gap-2" id="logo-container">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200">
            <Heart className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800">WawaMindSpace</span>
        </div>
        <div className="flex gap-4">
          <button onClick={() => setView('home')} className="text-sm font-bold text-emerald-600 hover:bg-emerald-50 px-4 py-2 rounded-full transition-colors">
            Beranda Tes
          </button>
        </div>
      </header>

      <main className="flex-grow container max-w-5xl mx-auto px-4 py-12">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12"
            >
              {/* Content directly to tests */}
              <section id="tests" className="space-y-12">
                <div className="text-center space-y-4">
                  <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                    Pusat Asesmen <span className="text-emerald-500">Kesehatan Mental</span>
                  </h1>
                  <p className="text-slate-500 max-w-xl mx-auto">
                    Pilih instrumen tes di bawah ini untuk mendapatkan analisis mendalam mengenai kondisi psikologis dan profil kepribadian Anda.
                  </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {(Object.keys(TESTS) as TestType[]).map((key) => {
                    const test = TESTS[key];
                    return (
                      <motion.div 
                        key={key}
                        whileHover={{ y: -8, scale: 1.02 }}
                        className="flex h-full"
                      >
                        <Card className="flex flex-col h-full transform transition-all duration-300 border-2 border-transparent hover:border-emerald-200">
                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm ${test.color}`}>
                            <test.icon className="w-7 h-7" />
                          </div>
                          <h3 className="text-xl font-bold mb-3">{test.title}</h3>
                          <p className="text-slate-500 mb-8 flex-grow leading-relaxed text-sm">
                            {test.description}
                          </p>
                          <Button 
                            onClick={() => startTest(key)} 
                            className="w-full justify-between group"
                            variant={['PHQ9', 'GAD7', 'PSS'].includes(key) ? 'primary' : 'outline'}
                          >
                            Mulai Tes <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              </section>
            </motion.div>
          )}

          {view === 'quiz' && activeTest && (
            <motion.div 
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-2xl mx-auto space-y-8 mt-8"
            >
              <div className="space-y-4">
                <button onClick={goBack} className="flex items-center gap-2 text-slate-500 hover:text-emerald-500 mb-8">
                  <ArrowLeft className="w-4 h-4" /> Kembali
                </button>
                <div className="flex justify-between items-end mb-2">
                  <div>
                    <span className="text-emerald-500 font-bold text-sm uppercase tracking-widest">Progress</span>
                    <h2 className="text-2xl font-bold">{TESTS[activeTest].title}</h2>
                  </div>
                  <span className="font-mono text-slate-400">
                    {currentIndex + 1} / {TESTS[activeTest].questions.length}
                  </span>
                </div>
                <ProgressBar current={currentIndex + 1} total={TESTS[activeTest].questions.length} />
              </div>

              <Card className="p-8 md:p-12 space-y-12">
                <motion.div 
                  key={currentIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-8"
                >
                  <h3 className="text-2xl font-medium leading-normal italic text-slate-800">
                    "{TESTS[activeTest].questions[currentIndex].text}"
                  </h3>
                  <div className="grid gap-4">
                    {TESTS[activeTest].questions[currentIndex].options.map((opt, idx) => (
                      <button 
                        key={idx}
                        onClick={() => handleAnswer(opt.value)}
                        className="group flex justify-between items-center p-5 rounded-2xl border-2 border-slate-100 hover:border-emerald-300 hover:bg-emerald-50/50 transition-all text-left"
                      >
                        <span className="text-slate-700 font-medium">{opt.text}</span>
                        <div className="w-6 h-6 rounded-full border-2 border-slate-200 group-hover:border-emerald-500 flex items-center justify-center">
                          <div className="w-3 h-3 rounded-full bg-emerald-500 scale-0 group-hover:scale-100 transition-transform" />
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              </Card>
            </motion.div>
          )}

          {view === 'result' && activeTest && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto space-y-8 mt-8"
            >
              <Card className="p-12 text-center space-y-8 bg-white border-none shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-emerald-500" />
                <div className="inline-flex w-20 h-20 bg-emerald-100 rounded-full items-center justify-center text-emerald-600 mb-4">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div className="space-y-4">
                  <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Hasil Analisis Anda</h2>
                  <h3 className={`text-4xl font-bold ${result.color}`}>{result.label}</h3>
                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 flex flex-col gap-3">
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest text-left">Analisis Detail</p>
                    {result.breakdown?.map((item, i) => (
                      <div key={i} className="flex justify-between items-center text-sm">
                        <span className="text-slate-600 italic">{item.split(":")[0]}</span>
                        <span className="font-bold text-slate-800">{item.split(":")[1]}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-lg text-slate-600 leading-relaxed max-w-md mx-auto">
                    {result.desc}
                  </p>
                </div>

                <div className="grid gap-4 pt-8">
                  <Button onClick={() => setView('home')} variant="primary" className="w-full">
                    Selesai & Beranda
                  </Button>
                  <Button onClick={() => setView('quiz')} variant="outline" className="w-full flex justify-center gap-2">
                    <RefreshCcw className="w-4 h-4" /> Ulangi Tes
                  </Button>
                </div>

                {/* Medical Disclaimer */}
                <div className="pt-8 border-t border-slate-100 flex gap-4 text-left items-start">
                  <div className="p-2 bg-slate-100 rounded-lg shrink-0">
                    <ShieldAlert className="w-5 h-5 text-slate-500" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 mb-1">Disclaimer Medis</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Hasil ini adalah alat skrining awal dan bukan diagnosis klinis. Kondisi kesehatan mental yang akurat hanya dapat ditentukan oleh tenaga profesional medis atau psikolog berlisensi.
                    </p>
                    <a 
                      href="https://www.google.com/search?q=konsultasi+psikolog+terdekat" 
                      target="_blank" 
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 mt-2 hover:underline"
                    >
                      Cari Bantuan Profesional <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12 px-4 md:px-8 mt-20">
        <div className="container max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Heart className="text-emerald-500 w-6 h-6" />
              <span className="text-xl font-bold tracking-tight">WawaMindSpace</span>
            </div>
            <p className="text-slate-500 max-w-sm">
              Misi kami adalah mendemokratisasi akses ke pemahaman kesehatan mental melalui teknologi dan empati.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold">Layanan Asesmen</h4>
            <ul className="text-slate-500 space-y-2 text-sm grid grid-cols-2">
              <li><a href="#" className="hover:text-emerald-500">Tes Depresi PHQ-9</a></li>
              <li><a href="#" className="hover:text-emerald-500">Tes Kecemasan GAD-7</a></li>
              <li><a href="#" className="hover:text-emerald-500">Tes MBTI</a></li>
              <li><a href="#" className="hover:text-emerald-500">Tes Big Five</a></li>
              <li><a href="#" className="hover:text-emerald-500">Skrining ADHD</a></li>
              <li><a href="#" className="hover:text-emerald-500">Skala Stres PSS</a></li>
            </ul>
          </div>
        </div>
        <div className="container max-w-5xl mx-auto pt-12 mt-12 border-t border-slate-100 text-center text-xs text-slate-400">
          © 2026 WawaMindSpace Indonesia. Dibuat dengan penuh perhatian untuk Anda.
        </div>
      </footer>
    </div>
  );
}
