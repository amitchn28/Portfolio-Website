import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X, CornerDownLeft } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface InteractiveTerminalProps {
  isOpen: boolean;
  onClose: () => void;
  profileData?: any;
  projectsList?: any[];
  skillsList?: any[];
  educationList?: any[];
}

interface LogEntry {
  cmd?: string;
  lines: string[];
  accent?: boolean;
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({
  isOpen,
  onClose,
  profileData,
  projectsList = [],
  skillsList = [],
  educationList = [],
}) => {
  const { colorMode, toggleColorMode, theme } = useTheme();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<LogEntry[]>([
    {
      lines: [
        'Amit Chauhan Portfolio Shell v2.4 — Connected to Neon PostgreSQL',
        'Type "help" or click a command chip below to inspect live data.',
      ],
      accent: true,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setTimeout(() => inputRef.current?.focus(), 80);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    let lines: string[] = [];

    if (cmd === 'help') {
      lines = [
        'Available commands:',
        '  whoami     -> Identity, focus & location',
        '  projects   -> List featured engineering & AI projects',
        '  qai-oli    -> Inspect flagship hybrid quantum AI benchmarks',
        '  skills     -> Show active technical stack',
        '  education  -> Show degree & university info',
        '  theme      -> Toggle Dark / Light surface mode',
        '  clear      -> Clear terminal output',
      ];
    } else if (cmd === 'whoami') {
      lines = [
        `Name     : ${profileData?.name || 'Amit Chauhan'}`,
        `Role     : ${profileData?.headline || 'Software Engineer & AI Developer'}`,
        `Location : ${profileData?.location || 'Mumbai, India'}`,
        `Status   : ${profileData?.currentStatus || 'CS Student'}`,
        `Theme    : ${theme.name} (${colorMode})`,
      ];
    } else if (cmd === 'projects') {
      lines =
        projectsList.length > 0
          ? projectsList.map(
              (p, i) => `  [${i + 1}] ${p.title} (${p.category || 'Engineering'}) — ${p.status}`
            )
          : ['  [1] QAI-OLI — Hybrid Quantum Artificial Intelligence', '  [2] Oral Cancer Detection CNN', '  [3] AI Home Energy Auditor'];
    } else if (cmd === 'qai-oli') {
      lines = [
        'Flagship Research: QAI-OLI (8-Qubit VQC + ConvNeXt-V2 + DenseNet-121)',
        '  • Binary Screening Triage : 98.40%',
        '  • Four-Class Accuracy     : 83.77%',
        '  • Malignancy Sens. F1     : 89.40%',
        '  • Macro F1 (All Classes)  : 82.90%',
        '  • End-to-End Latency      : < 2.5s',
        '  Live: https://qai-oli.vercel.app/',
      ];
    } else if (cmd === 'skills') {
      const names = skillsList.map((s) => s.name).filter(Boolean);
      lines = [
        `Stack (${names.length} tools):`,
        `  ${names.length > 0 ? names.join(', ') : 'C++, Java, Python, JavaScript, React.js, Node.js, MongoDB, SQL, Git, GitHub'}`,
      ];
    } else if (cmd === 'education') {
      const edu = educationList[0];
      lines = [
        `Degree      : ${edu?.degree || 'B.E. Computer Engineering'}`,
        `College     : ${edu?.institution || 'ARMIET, University of Mumbai'}`,
        `Timeline    : ${edu?.startYear || 2023} — ${edu?.endYear || 2027}`,
      ];
    } else if (cmd === 'theme') {
      toggleColorMode();
      lines = [`Switched appearance mode -> ${colorMode === 'dark' ? 'light' : 'dark'}`];
    } else {
      lines = [`Command not found: "${cmd}". Type "help" for available commands.`];
    }

    setHistory((prev) => [...prev, { cmd: rawCmd.trim(), lines }]);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Interactive Developer Terminal"
        className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/65 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.18 }}
          className="relative w-full max-w-2xl bg-[#0B0F17] text-slate-200 border border-[#233044] rounded-[var(--radius-md)] shadow-2xl overflow-hidden z-10 flex flex-col max-h-[78vh]"
        >
          {/* Window Bar */}
          <div className="px-4 py-3 bg-[#101622] border-b border-[#233044] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 ml-2">
                <Terminal className="w-3.5 h-3.5 text-[#E2B17A]" />
                <span>amit@portfolio:~</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close terminal"
              className="p-1 rounded text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Command Chips */}
          <div className="px-4 py-2 bg-[#0D131D] border-b border-[#233044] flex flex-wrap gap-1.5">
            {['help', 'whoami', 'projects', 'qai-oli', 'skills', 'education', 'theme', 'clear'].map(
              (c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => executeCommand(c)}
                  className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#16202F] hover:bg-[#233044] text-slate-300 border border-[#233044] transition-colors"
                >
                  {c}
                </button>
              )
            )}
          </div>

          {/* Output History */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-xs sm:text-[13px]">
            {history.map((entry, idx) => (
              <div key={idx} className="space-y-1">
                {entry.cmd && (
                  <div className="flex items-center gap-2 text-[#E2B17A]">
                    <span>$</span>
                    <span className="text-white">{entry.cmd}</span>
                  </div>
                )}
                {entry.lines.map((line, lIdx) => (
                  <div
                    key={lIdx}
                    className={`whitespace-pre-wrap leading-relaxed ${
                      entry.accent ? 'text-[#E2B17A]' : 'text-slate-300'
                    }`}
                  >
                    {line}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Input Prompt */}
          <form onSubmit={handleSubmit} className="px-4 py-3 bg-[#101622] border-t border-[#233044] flex items-center gap-2">
            <span className="font-mono text-xs text-[#E2B17A] shrink-0">$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a command (e.g. help, projects, qai-oli)..."
              className="w-full bg-transparent font-mono text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Run command"
              className="p-1.5 rounded bg-[#16202F] text-slate-300 hover:text-white border border-[#233044]"
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
