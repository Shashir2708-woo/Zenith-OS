import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Mic,
  MicOff,
  Paperclip,
  Image as ImageIcon,
  Sparkles,
  Brain,
  Bot,
  User,
  Volume2,
  Copy,
  Check,
  Zap,
  BookmarkPlus,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { ClayCard } from '../components/common/ClayCard';
import { ClayButton } from '../components/common/ClayButton';
import { ClayBadge } from '../components/common/ClayBadge';
import { AIOrb } from '../components/ai-orb/AIOrb';
import { useChat } from '../context/ChatContext';
import { useMemory } from '../context/MemoryContext';
import { useSystem } from '../context/SystemContext';
import { AIMode, FileAttachment } from '../types/chat';
import { QUICK_ACTIONS } from '../data/zenithPersonality';

export const AICore: React.FC = () => {
  const {
    messages,
    sendMessage,
    activeMode,
    setActiveMode,
    isAiThinking,
    activeConversation,
    createNewConversation,
    sendQuickAction,
    acceptMemoryProposal,
    declineMemoryProposal,
  } = useChat();

  const { addMemory } = useMemory();
  const { playTactileSound, addToast } = useSystem();

  const [inputContent, setInputContent] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [attachments, setAttachments] = useState<FileAttachment[]>([]);
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const modes: AIMode[] = ['STUDY', 'FOCUS', 'PROJECT', 'PLANNING', 'ANALYSIS', 'CASUAL'];

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isAiThinking]);

  // Voice speech-to-text simulation / Web Speech API
  const toggleVoiceInput = () => {
    playTactileSound('pop');
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      addToast({
        type: 'info',
        title: 'Voice Simulation',
        message: 'Speech synthesis initialized for Zenith command.',
      });
      setInputContent('Explain inheritance and polymorphism in C++ from first principles.');
      return;
    }

    try {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;

      if (!isRecording) {
        setIsRecording(true);
        recognition.start();

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInputContent(transcript);
          setIsRecording(false);
        };

        recognition.onerror = () => {
          setIsRecording(false);
        };

        recognition.onend = () => {
          setIsRecording(false);
        };
      } else {
        recognition.stop();
        setIsRecording(false);
      }
    } catch {
      setIsRecording(false);
    }
  };

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputContent.trim() && attachments.length === 0) return;

    const text = inputContent;
    const currentAttachments = [...attachments];
    setInputContent('');
    setAttachments([]);

    await sendMessage(text, currentAttachments);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, isImg = false) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const file = files[0];

    playTactileSound('pop');
    const newAttachment: FileAttachment = {
      id: 'att-' + Date.now(),
      name: file.name,
      size: file.size,
      type: isImg ? 'image' : 'document',
      url: URL.createObjectURL(file),
      previewUrl: isImg ? URL.createObjectURL(file) : undefined,
    };

    setAttachments((prev) => [...prev, newAttachment]);
    addToast({
      type: 'info',
      title: 'File Attached',
      message: `${file.name} queued for Zenith analysis.`,
    });
  };

  const copyToClipboard = (id: string, text: string) => {
    playTactileSound('click');
    navigator.clipboard.writeText(text);
    setCopiedMessageId(id);
    setTimeout(() => setCopiedMessageId(null), 2000);
    addToast({
      type: 'success',
      title: 'Copied to Clipboard',
      message: 'Intelligence text copied successfully.',
    });
  };

  const speakText = (text: string) => {
    playTactileSound('zenith');
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const clean = text.replace(/[*#`_]/g, '');
      const utterance = new SpeechSynthesisUtterance(clean.slice(0, 300));
      utterance.pitch = 1.0;
      utterance.rate = 1.05;
      window.speechSynthesis.speak(utterance);
    }
  };

  const saveMessageToMemoryVault = async (text: string) => {
    playTactileSound('zenith');
    await addMemory('Important Information', text.slice(0, 240), 'medium', false);
    addToast({
      type: 'zenith',
      title: 'Saved to Memory Vault',
      message: 'Extracted fact preserved in long-term cognitive storage.',
    });
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col gap-4">
      {/* 1. Header Toolbar */}
      <ClayCard padding="sm" className="flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <AIOrb size="sm" mode={activeMode} showStatus={false} />
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-800 font-heading">
                ZENITH Intelligence Core
              </h2>
              <ClayBadge variant="accent">{activeMode}</ClayBadge>
            </div>
            <p className="text-xs text-slate-500 line-clamp-1">
              {activeConversation?.title || 'Direct Intelligence Channel'}
            </p>
          </div>
        </div>

        {/* Mode Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 bg-[#EAF0F6] p-1 rounded-full shadow-clay-inset">
          {modes.map((mode) => (
            <button
              key={mode}
              onClick={() => {
                playTactileSound('click');
                setActiveMode(mode);
              }}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeMode === mode
                  ? 'bg-white text-indigo-600 shadow-clay-sm scale-100'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>

        <ClayButton
          size="sm"
          variant="subtle"
          onClick={() => createNewConversation()}
          leftIcon={<Sparkles className="w-3.5 h-3.5" />}
        >
          New Chat
        </ClayButton>
      </ClayCard>

      {/* 2. Messages Conversation Stream */}
      <ClayCard
        padding="none"
        className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 flex flex-col"
      >
        {messages.length === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-5 my-auto">
            <AIOrb size="lg" mode={activeMode} isThinking={isAiThinking} />
            <div className="max-w-md space-y-2">
              <h3 className="text-xl font-extrabold text-slate-800 font-heading">
                “What is our objective, Boss?”
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                ZENITH is ready. All memory contexts, academic schedules, and project state are loaded.
              </p>
            </div>

            {/* Quick Actions Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-w-xl w-full pt-2">
              {QUICK_ACTIONS.map((qa) => (
                <ClayButton
                  key={qa.label}
                  size="sm"
                  variant="secondary"
                  className="text-xs py-2 px-3 justify-start text-left truncate"
                  onClick={() => sendQuickAction(qa.label, qa.prompt, qa.mode)}
                  leftIcon={<Zap className="w-3 h-3 text-indigo-600 shrink-0" />}
                >
                  {qa.label}
                </ClayButton>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3.5 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className="w-9 h-9 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-clay-accent shrink-0 mt-1">
                  <Bot className="w-5 h-5" />
                </div>
              )}

              <div
                className={`max-w-2xl rounded-3xl p-5 shadow-clay-md border relative group ${
                  isUser
                    ? 'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white border-white/30 rounded-tr-sm'
                    : 'bg-[#F8FAFD] text-slate-800 border-white/90 rounded-tl-sm'
                }`}
              >
                {/* Attachments preview if present */}
                {msg.attachments && msg.attachments.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {msg.attachments.map((att) => (
                      <div
                        key={att.id}
                        className={`px-3 py-1 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${
                          isUser ? 'bg-indigo-700/60 text-white' : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        <Paperclip className="w-3 h-3" />
                        <span className="truncate max-w-[140px]">{att.name}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Content */}
                <div className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap font-sans">
                  {msg.content}
                </div>

                {/* Interactive Memory Proposal Card (Would you like me to remember this?) */}
                {msg.memoryProposal && (
                  <div className="mt-4 p-4 rounded-2xl bg-indigo-50/90 border border-indigo-200 text-indigo-950 shadow-clay-card">
                    {msg.memoryProposal.status === 'pending' && (
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-2 text-indigo-700 font-bold text-xs">
                          <Brain className="w-4 h-4 text-indigo-600 animate-pulse" />
                          <span>“Would you like me to remember this, Boss?”</span>
                        </div>
                        <div className="text-xs bg-white/80 p-2.5 rounded-xl border border-indigo-100 font-medium text-slate-700">
                          <span className="text-indigo-600 font-bold">[{msg.memoryProposal.category}]</span> {msg.memoryProposal.content}
                        </div>
                        <div className="flex items-center gap-2 pt-1">
                          <button
                            onClick={() => acceptMemoryProposal(msg.id)}
                            className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-clay-button flex items-center gap-1.5 cursor-pointer transition-all"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" /> Remember
                          </button>
                          <button
                            onClick={() => declineMemoryProposal(msg.id)}
                            className="px-3 py-1.5 rounded-xl bg-white hover:bg-gray-100 text-slate-600 text-xs font-bold shadow-clay-sm flex items-center gap-1.5 cursor-pointer transition-all"
                          >
                            <XCircle className="w-3.5 h-3.5" /> Not Now
                          </button>
                        </div>
                      </div>
                    )}

                    {msg.memoryProposal.status === 'accepted' && (
                      <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Indexed into Memory Vault:</span>
                        <span className="text-slate-700 font-normal">"{msg.memoryProposal.content}"</span>
                      </div>
                    )}

                    {msg.memoryProposal.status === 'declined' && (
                      <div className="text-xs text-slate-400 font-medium italic">
                        Memory suggestion dismissed.
                      </div>
                    )}
                  </div>
                )}

                {/* Timestamp, Model & Tool Actions */}
                <div
                  className={`mt-3 flex items-center justify-between text-[11px] font-medium pt-1 ${
                    isUser ? 'text-indigo-100' : 'text-slate-400'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    {msg.modelUsed && (
                      <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-slate-200/60 text-slate-600">
                        {msg.modelUsed}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => speakText(msg.content)}
                      className="hover:text-indigo-600 p-0.5 cursor-pointer"
                      title="Listen via Voice"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => copyToClipboard(msg.id, msg.content)}
                      className="hover:text-slate-700 p-0.5 cursor-pointer"
                      title="Copy response"
                    >
                      {copiedMessageId === msg.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                    {!isUser && (
                      <button
                        onClick={() => saveMessageToMemoryVault(msg.content)}
                        className="hover:text-indigo-600 p-0.5 cursor-pointer"
                        title="Save key point to Memory Vault"
                      >
                        <BookmarkPlus className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {isUser && (
                <div className="w-9 h-9 rounded-2xl bg-[#EAF0F6] text-slate-700 flex items-center justify-center shadow-clay-inset shrink-0 mt-1">
                  <User className="w-5 h-5" />
                </div>
              )}
            </motion.div>
          );
        })}

        {/* Thinking State Animation */}
        {isAiThinking && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3.5 justify-start"
          >
            <div className="w-9 h-9 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-clay-accent shrink-0">
              <Bot className="w-5 h-5 animate-pulse" />
            </div>
            <div className="bg-[#F8FAFD] rounded-3xl rounded-tl-sm p-4 shadow-clay-md border border-white/80 flex items-center gap-3 text-xs font-bold text-indigo-600">
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-indigo-600"
              />
              <span>ZENITH IS COMPUTING DIRECTIVE...</span>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </ClayCard>

      {/* 3. Tactile Chat Input Bar */}
      <ClayCard padding="sm" className="shrink-0">
        {/* Queued Attachments Preview */}
        {attachments.length > 0 && (
          <div className="flex flex-wrap gap-2 pb-2 mb-2 border-b border-slate-200">
            {attachments.map((att) => (
              <div
                key={att.id}
                className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold flex items-center gap-2 shadow-clay-sm"
              >
                <span>{att.name}</span>
                <button
                  onClick={() => setAttachments(attachments.filter((a) => a.id !== att.id))}
                  className="hover:text-rose-500 cursor-pointer"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        <form onSubmit={handleSend} className="flex items-center gap-2">
          {/* File Attachments */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={(e) => handleFileUpload(e, false)}
            className="hidden"
          />
          <input
            type="file"
            accept="image/*"
            ref={imageInputRef}
            onChange={(e) => handleFileUpload(e, true)}
            className="hidden"
          />

          <ClayButton
            type="button"
            size="icon"
            variant="subtle"
            title="Attach Document"
            onClick={() => fileInputRef.current?.click()}
            className="w-10 h-10 shrink-0"
          >
            <Paperclip className="w-4 h-4 text-slate-600" />
          </ClayButton>

          <ClayButton
            type="button"
            size="icon"
            variant="subtle"
            title="Attach Image"
            onClick={() => imageInputRef.current?.click()}
            className="w-10 h-10 shrink-0"
          >
            <ImageIcon className="w-4 h-4 text-slate-600" />
          </ClayButton>

          <ClayButton
            type="button"
            size="icon"
            variant={isRecording ? 'danger' : 'subtle'}
            title={isRecording ? 'Stop Recording' : 'Voice Input'}
            onClick={toggleVoiceInput}
            className="w-10 h-10 shrink-0"
          >
            {isRecording ? (
              <MicOff className="w-4 h-4 animate-pulse text-white" />
            ) : (
              <Mic className="w-4 h-4 text-slate-600" />
            )}
          </ClayButton>

          {/* Text Input */}
          <input
            type="text"
            value={inputContent}
            onChange={(e) => setInputContent(e.target.value)}
            placeholder={`Instruct ZENITH in ${activeMode} mode...`}
            className="flex-1 bg-[#EAF0F6] text-slate-800 placeholder-slate-400 font-medium px-4 py-3 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 transition-all text-sm"
          />

          {/* Submit */}
          <ClayButton
            type="submit"
            variant="primary"
            size="icon"
            soundType="zenith"
            disabled={!inputContent.trim() && attachments.length === 0}
            className="w-11 h-11 shrink-0"
          >
            <Send className="w-4 h-4" />
          </ClayButton>
        </form>
      </ClayCard>
    </div>
  );
};

export default AICore;
