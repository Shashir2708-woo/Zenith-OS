import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  GraduationCap,
  Code2,
  Target,
  Sparkles,
  Cpu,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Zap,
  BookOpen,
  Terminal,
  Clock,
  Compass,
  Tv,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSystem } from '../context/SystemContext';
import { ClayButton } from '../components/common/ClayButton';
import { ClayCard } from '../components/common/ClayCard';
import { ClayBadge } from '../components/common/ClayBadge';

const AI_MODULES_LIST = [
  { id: 'Studying', icon: BookOpen, label: 'Studying', desc: 'Syllabus deconstructions & spaced repetition' },
  { id: 'Programming', icon: Terminal, label: 'Programming', desc: 'Architecture, debugging & code reviews' },
  { id: 'Exams', icon: GraduationCap, label: 'Exams', desc: 'Timed mock drill & priority cramming plans' },
  { id: 'Projects', icon: Cpu, label: 'Projects', desc: 'Kanban boards, milestone tracking & RFCs' },
  { id: 'Productivity', icon: Clock, label: 'Productivity', desc: 'Deep work focus timers & distraction blocks' },
  { id: 'Goal tracking', icon: Target, label: 'Goal tracking', desc: 'Milestone tracking with completion probability' },
  { id: 'Learning', icon: Sparkles, label: 'Learning', desc: 'First-principles breakdowns of complex topics' },
  { id: 'Planning', icon: Compass, label: 'Planning', desc: 'Daily tactical briefings & energy curve mapping' },
  { id: 'Personal development', icon: Zap, label: 'Personal development', desc: 'Biometric recovery & cognitive habits' },
  { id: 'Anime recommendations', icon: Tv, label: 'Anime recommendations', desc: 'Tactical rest matchmaking tailored to break duration' },
];

export const Onboarding: React.FC = () => {
  const { user, saveOnboardingProfile } = useAuth();
  const { playTactileSound, addToast } = useSystem();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Step 1: Basic Information
  const [name, setName] = useState(user?.displayName || '');
  const [preferredName, setPreferredName] = useState(user?.displayName || '');
  const [age, setAge] = useState('21');
  const [country, setCountry] = useState('United States');
  const [timezone, setTimezone] = useState(Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC');

  // Step 2: Education
  const [status, setStatus] = useState<'Student' | 'Working' | 'Other'>('Student');
  const [institution, setInstitution] = useState('');
  const [course, setCourse] = useState('');
  const [branch, setBranch] = useState('');
  const [year, setYear] = useState('3rd Year');
  const [semester, setSemester] = useState('6th Semester');
  const [subjectsInput, setSubjectsInput] = useState('');
  const [academicGoals, setAcademicGoals] = useState('');

  // Step 3: Skills
  const [currentSkillsInput, setCurrentSkillsInput] = useState('');
  const [learningSkillsInput, setLearningSkillsInput] = useState('');
  const [skillLevel, setSkillLevel] = useState('Intermediate');

  // Step 4: Goals
  const [shortTermGoals, setShortTermGoals] = useState('');
  const [longTermGoals, setLongTermGoals] = useState('');
  const [careerGoals, setCareerGoals] = useState('');
  const [personalGoals, setPersonalGoals] = useState('');
  const [currentProjectsInput, setCurrentProjectsInput] = useState('');

  // Step 5: Preferences
  const [learningStyle, setLearningStyle] = useState('First-principles, rigorous & mathematical');
  const [studyTime, setStudyTime] = useState('Morning (08:00 - 12:00) & Late Evening (20:00 - 23:30)');
  const [responseStyle, setResponseStyle] = useState('Direct, witty, dry humor with clean markdown');
  const [aiPersonality, setAiPersonality] = useState('Calm, Intelligent, Loyal, Precise, Dry Humor');
  const [interestsInput, setInterestsInput] = useState('AI Architecture, Distributed Systems, Mathematics');
  const [hobbiesInput, setHobbiesInput] = useState('Running, Chess, Tech Prototyping');
  const [animeInput, setAnimeInput] = useState('Frieren, Steins;Gate, Mob Psycho 100');

  // Step 6: AI Modules
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'Studying',
    'Programming',
    'Exams',
    'Projects',
    'Productivity',
    'Goal tracking',
    'Learning',
    'Planning',
    'Personal development',
    'Anime recommendations',
  ]);

  const toggleModule = (id: string) => {
    playTactileSound('click');
    if (selectedModules.includes(id)) {
      if (selectedModules.length > 1) {
        setSelectedModules(selectedModules.filter((m) => m !== id));
      }
    } else {
      setSelectedModules([...selectedModules, id]);
    }
  };

  const handleNext = () => {
    playTactileSound('click');
    if (currentStep < 7) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    playTactileSound('click');
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleCompleteInitialization = async () => {
    setIsSubmitting(true);
    playTactileSound('zenith');

    const splitComma = (str: string) =>
      str
        .split(/[,;\n]/)
        .map((s) => s.trim())
        .filter(Boolean);

    const subjects = splitComma(subjectsInput);
    const currentSkills = splitComma(currentSkillsInput);
    const learningSkills = splitComma(learningSkillsInput);
    const shortGoals = splitComma(shortTermGoals);
    const longGoals = splitComma(longTermGoals);
    const projects = splitComma(currentProjectsInput);
    const interests = splitComma(interestsInput);
    const hobbies = splitComma(hobbiesInput);
    const anime = splitComma(animeInput);

    // Calculate dynamic personalization score
    let score = 75;
    if (name && preferredName) score += 5;
    if (institution && branch) score += 5;
    if (currentSkills.length >= 2) score += 4;
    if (shortGoals.length >= 1) score += 4;
    if (selectedModules.length >= 6) score += 6;
    score = Math.min(score, 98);

    const payload = {
      profile: {
        name: name.trim() || 'Alex Mercer',
        preferredName: preferredName.trim() || name.trim() || 'Alex',
        age: age.trim() || '21',
        country: country.trim() || 'United States',
        timezone: timezone.trim() || 'UTC',
      },
      education: {
        status,
        institution: institution.trim() || 'Institute of Advanced Science',
        course: course.trim() || 'Bachelor of Science',
        branch: branch.trim() || 'Computer Science & AI',
        year: year || '3rd Year',
        semester: semester || '6th Semester',
        subjects: subjects.length > 0 ? subjects : ['Machine Learning', 'Operating Systems', 'Algorithms'],
        currentGoals: academicGoals.trim() || 'Achieve top academic ranking and master deep tech.',
      },
      skills: {
        current: currentSkills.length > 0 ? currentSkills : ['TypeScript', 'Python', 'C++'],
        learning: learningSkills.length > 0 ? learningSkills : ['CUDA Kernels', 'Distributed Consensus'],
        level: skillLevel,
      },
      goals: {
        shortTerm: shortGoals.length > 0 ? shortGoals : ['Master Transformer architectures', 'Deploy Zenith OS'],
        longTerm: longGoals.length > 0 ? longGoals : ['Pioneer zero-overhead foundation model runtimes'],
        academic: [academicGoals.trim() || 'Maintain top GPA across all courses'],
        career: [careerGoals.trim() || 'Lead deep tech software architectures'],
        personal: [personalGoals.trim() || 'Optimize daily cognitive throughput'],
        currentProjects: projects.length > 0 ? projects : ['ZENITH Personal Intelligence OS'],
      },
      preferences: {
        learningStyle,
        studyTime,
        responseStyle,
        personalityPreference: aiPersonality,
        interests: interests.length > 0 ? interests : ['AI Architecture', 'Distributed Systems'],
        hobbies: hobbies.length > 0 ? hobbies : ['Running', 'Chess'],
        animePreferences: anime.length > 0 ? anime : ['Frieren', 'Steins;Gate'],
      },
      aiPreferences: {
        enabledModules: selectedModules,
        personality: aiPersonality,
      },
      personalizationScore: score,
    };

    await saveOnboardingProfile(payload);

    addToast({
      type: 'zenith',
      title: 'ZENITH Synchronized',
      message: `Neural matrix configured at ${score}% personalization. Welcome aboard, ${payload.profile.preferredName}.`,
      duration: 5000,
    });

    setIsSubmitting(false);
    navigate('/dashboard');
  };

  const stepsList = [
    { num: 1, title: 'Identity', icon: User },
    { num: 2, title: 'Education', icon: GraduationCap },
    { num: 3, title: 'Skills', icon: Code2 },
    { num: 4, title: 'Goals', icon: Target },
    { num: 5, title: 'Preferences', icon: Sparkles },
    { num: 6, title: 'AI Modules', icon: Cpu },
    { num: 7, title: 'Sync', icon: CheckCircle2 },
  ];

  return (
    <div className="min-h-screen bg-clay-bg flex flex-col justify-between p-4 sm:p-6 lg:p-8 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Header */}
      <div className="max-w-4xl w-full mx-auto flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white font-mono font-bold shadow-clay-button">
            Z
          </div>
          <div>
            <h1 className="text-xl font-bold text-clay-text tracking-tight flex items-center gap-2">
              ZENITH <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 font-bold border border-indigo-200">OS v4.8</span>
            </h1>
            <p className="text-xs text-clay-text-muted">Personal Intelligence Calibration</p>
          </div>
        </div>

        {/* Step Indicator Badges */}
        <div className="hidden sm:flex items-center gap-2">
          {stepsList.map((s) => (
            <div
              key={s.num}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold transition-all ${
                currentStep === s.num
                  ? 'bg-indigo-600 text-white shadow-clay-card scale-105'
                  : currentStep > s.num
                  ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                  : 'bg-clay-card text-clay-text-muted opacity-60'
              }`}
            >
              <s.icon className="w-3.5 h-3.5" />
              <span>{s.title}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-3xl w-full mx-auto flex-1 flex flex-col justify-center my-4">
        <AnimatePresence mode="wait">
          {/* STEP 1 — BASIC INFORMATION */}
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <ClayCard className="p-6 sm:p-8 space-y-6">
                <div className="border-b border-gray-200 pb-4">
                  <div className="flex items-center gap-2 text-indigo-600 font-mono text-xs font-bold uppercase tracking-wider mb-1">
                    <User className="w-4 h-4" /> Step 1 of 6 — Identity Telemetry
                  </div>
                  <h2 className="text-2xl font-extrabold text-clay-text">Who will ZENITH be serving?</h2>
                  <p className="text-sm text-clay-text-muted mt-1">
                    Provide your primary credentials so the neural assistant addresses you with proper protocol.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                      Full Legal Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Alex Mercer"
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                      Preferred Call Sign / Name <span className="text-indigo-600">*</span>
                    </label>
                    <input
                      type="text"
                      value={preferredName}
                      onChange={(e) => setPreferredName(e.target.value)}
                      placeholder="e.g. Alex (or Boss)"
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                      Age
                    </label>
                    <input
                      type="text"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="e.g. 21"
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                      Country
                    </label>
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="e.g. United States"
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                      Operating Time Zone
                    </label>
                    <input
                      type="text"
                      value={timezone}
                      onChange={(e) => setTimezone(e.target.value)}
                      placeholder="e.g. America/New_York (UTC-5)"
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    />
                  </div>
                </div>
              </ClayCard>
            </motion.div>
          )}

          {/* STEP 2 — EDUCATION */}
          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <ClayCard className="p-6 sm:p-8 space-y-6">
                <div className="border-b border-gray-200 pb-4">
                  <div className="flex items-center gap-2 text-indigo-600 font-mono text-xs font-bold uppercase tracking-wider mb-1">
                    <GraduationCap className="w-4 h-4" /> Step 2 of 6 — Academic & Professional Context
                  </div>
                  <h2 className="text-2xl font-extrabold text-clay-text">Current Academic Vector</h2>
                  <p className="text-sm text-clay-text-muted mt-1">
                    ZENITH structures its study hub, spaced repetition, and exam prep around your curriculum.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                      Current Standing
                    </label>
                    <div className="flex gap-3">
                      {(['Student', 'Working', 'Other'] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => {
                            playTactileSound('click');
                            setStatus(st);
                          }}
                          className={`flex-1 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${
                            status === st
                              ? 'bg-indigo-600 text-white shadow-clay-button'
                              : 'bg-gray-100 text-clay-text hover:bg-gray-200 shadow-inner'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                        School / College / Institution
                      </label>
                      <input
                        type="text"
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                        placeholder="e.g. Stanford University / Tech Institute"
                        className="w-full px-4 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                        Course / Degree
                      </label>
                      <input
                        type="text"
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                        placeholder="e.g. B.S. / Master of Science"
                        className="w-full px-4 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                        Branch / Department
                      </label>
                      <input
                        type="text"
                        value={branch}
                        onChange={(e) => setBranch(e.target.value)}
                        placeholder="e.g. Computer Science & AI"
                        className="w-full px-4 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                          Year
                        </label>
                        <input
                          type="text"
                          value={year}
                          onChange={(e) => setYear(e.target.value)}
                          placeholder="e.g. 3rd Year"
                          className="w-full px-3 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                          Semester
                        </label>
                        <input
                          type="text"
                          value={semester}
                          onChange={(e) => setSemester(e.target.value)}
                          placeholder="e.g. 6th Sem"
                          className="w-full px-3 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                      Enrolled Subjects (comma separated)
                    </label>
                    <input
                      type="text"
                      value={subjectsInput}
                      onChange={(e) => setSubjectsInput(e.target.value)}
                      placeholder="e.g. CS-480 Machine Learning, CS-495 Distributed Systems, MATH-330 Differential Geometry"
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                      Current Academic Goals
                    </label>
                    <input
                      type="text"
                      value={academicGoals}
                      onChange={(e) => setAcademicGoals(e.target.value)}
                      placeholder="e.g. Complete semester finals with straight A+ grades and finish AI lab benchmarks"
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    />
                  </div>
                </div>
              </ClayCard>
            </motion.div>
          )}

          {/* STEP 3 — SKILLS */}
          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <ClayCard className="p-6 sm:p-8 space-y-6">
                <div className="border-b border-gray-200 pb-4">
                  <div className="flex items-center gap-2 text-indigo-600 font-mono text-xs font-bold uppercase tracking-wider mb-1">
                    <Code2 className="w-4 h-4" /> Step 3 of 6 — Technical Arsenal
                  </div>
                  <h2 className="text-2xl font-extrabold text-clay-text">Technical Skills & Stacks</h2>
                  <p className="text-sm text-clay-text-muted mt-1">
                    Helps ZENITH provide code solutions at the exact depth and abstraction level you require.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                      Current Mastered Languages & Frameworks (comma separated)
                    </label>
                    <textarea
                      rows={2}
                      value={currentSkillsInput}
                      onChange={(e) => setCurrentSkillsInput(e.target.value)}
                      placeholder="e.g. TypeScript, React, Python, C++, PyTorch, Docker, PostgreSQL"
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                      Skills & Frameworks You Want to Master Next
                    </label>
                    <textarea
                      rows={2}
                      value={learningSkillsInput}
                      onChange={(e) => setLearningSkillsInput(e.target.value)}
                      placeholder="e.g. Rust CUDA Kernels, Distributed KV-Cache, LLM Quantization"
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                      Current Engineering Skill Level
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {['Beginner', 'Intermediate', 'Advanced', 'Expert'].map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => {
                            playTactileSound('click');
                            setSkillLevel(lvl);
                          }}
                          className={`py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${
                            skillLevel === lvl
                              ? 'bg-indigo-600 text-white shadow-clay-button'
                              : 'bg-gray-100 text-clay-text hover:bg-gray-200 shadow-inner'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </ClayCard>
            </motion.div>
          )}

          {/* STEP 4 — GOALS */}
          {currentStep === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <ClayCard className="p-6 sm:p-8 space-y-6">
                <div className="border-b border-gray-200 pb-4">
                  <div className="flex items-center gap-2 text-indigo-600 font-mono text-xs font-bold uppercase tracking-wider mb-1">
                    <Target className="w-4 h-4" /> Step 4 of 6 — Strategic Objectives
                  </div>
                  <h2 className="text-2xl font-extrabold text-clay-text">What are we optimizing for?</h2>
                  <p className="text-sm text-clay-text-muted mt-1">
                    ZENITH cross-references your daily priorities with these goals to prevent mission drift.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                      Short-Term Goals (Next 1-3 Months)
                    </label>
                    <input
                      type="text"
                      value={shortTermGoals}
                      onChange={(e) => setShortTermGoals(e.target.value)}
                      placeholder="e.g. Master Transformer self-attention derivations, Ship ZENITH AI Core"
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                      Long-Term Vision (1-3 Years)
                    </label>
                    <input
                      type="text"
                      value={longTermGoals}
                      onChange={(e) => setLongTermGoals(e.target.value)}
                      placeholder="e.g. Architect foundation models, publish systems research, lead deep tech AI lab"
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                        Career Ambitions
                      </label>
                      <input
                        type="text"
                        value={careerGoals}
                        onChange={(e) => setCareerGoals(e.target.value)}
                        placeholder="e.g. Senior AI Systems Architect / Founder"
                        className="w-full px-4 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                        Personal / Physical Goals
                      </label>
                      <input
                        type="text"
                        value={personalGoals}
                        onChange={(e) => setPersonalGoals(e.target.value)}
                        placeholder="e.g. Sub-42min 10k run, 8hr consistent sleep"
                        className="w-full px-4 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                      Current Active Projects
                    </label>
                    <input
                      type="text"
                      value={currentProjectsInput}
                      onChange={(e) => setCurrentProjectsInput(e.target.value)}
                      placeholder="e.g. ZENITH OS, Aegis Vector Index, CUDA Kernel Benchmarks"
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    />
                  </div>
                </div>
              </ClayCard>
            </motion.div>
          )}

          {/* STEP 5 — PREFERENCES */}
          {currentStep === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <ClayCard className="p-6 sm:p-8 space-y-6">
                <div className="border-b border-gray-200 pb-4">
                  <div className="flex items-center gap-2 text-indigo-600 font-mono text-xs font-bold uppercase tracking-wider mb-1">
                    <Sparkles className="w-4 h-4" /> Step 5 of 6 — Cognitive Preferences
                  </div>
                  <h2 className="text-2xl font-extrabold text-clay-text">Communication & Workflow</h2>
                  <p className="text-sm text-clay-text-muted mt-1">
                    Tune how ZENITH responds, schedules rest intervals, and tailors recommendations.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                      Preferred Learning Style
                    </label>
                    <select
                      value={learningStyle}
                      onChange={(e) => setLearningStyle(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    >
                      <option value="First-principles, rigorous & mathematical">
                        First-Principles & Mathematical Invariants (Rigorous)
                      </option>
                      <option value="Hands-on code implementations & architectural blueprints">
                        Practical Implementation & Architectural Blueprints
                      </option>
                      <option value="Visual mental models & state diagrams">
                        Visual Mental Models & State Flow Diagrams
                      </option>
                      <option value="Socratic inquiry with high-density bullet points">
                        Socratic Inquiry & Concise Bullet Points
                      </option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                        Typical Peak Focus Window
                      </label>
                      <input
                        type="text"
                        value={studyTime}
                        onChange={(e) => setStudyTime(e.target.value)}
                        placeholder="e.g. 08:30 – 12:45 & 19:30 – 22:30"
                        className="w-full px-4 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                        AI Personality Demeanor
                      </label>
                      <select
                        value={aiPersonality}
                        onChange={(e) => setAiPersonality(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                      >
                        <option value="Calm, Intelligent, Loyal, Precise, Dry Humor">
                          Calm, Loyal, Precise, Dry Humor & Sarcastic (Iconic Zenith)
                        </option>
                        <option value="Disciplined Tactical Commander (Direct, No-Nonsense)">
                          Disciplined Tactical Commander (Direct, High Urgency)
                        </option>
                        <option value="Intellectual Mentor & Masterclass Tutor">
                          Intellectual Mentor & Masterclass Tutor
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-clay-text mb-1.5 uppercase tracking-wider">
                      Anime / Rest Preferences (for tactical break matchmaking)
                    </label>
                    <input
                      type="text"
                      value={animeInput}
                      onChange={(e) => setAnimeInput(e.target.value)}
                      placeholder="e.g. Frieren, Steins;Gate, Mob Psycho 100, Dr. STONE, Violet Evergarden"
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-100/90 border border-gray-200 shadow-inner text-clay-text text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    />
                  </div>
                </div>
              </ClayCard>
            </motion.div>
          )}

          {/* STEP 6 — AI MODULE CONFIGURATION */}
          {currentStep === 6 && (
            <motion.div
              key="step6"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <ClayCard className="p-6 sm:p-8 space-y-6">
                <div className="border-b border-gray-200 pb-4">
                  <div className="flex items-center gap-2 text-indigo-600 font-mono text-xs font-bold uppercase tracking-wider mb-1">
                    <Cpu className="w-4 h-4" /> Step 6 of 6 — Neural Module Activation
                  </div>
                  <h2 className="text-2xl font-extrabold text-clay-text">What should ZENITH help you with?</h2>
                  <p className="text-sm text-clay-text-muted mt-1">
                    Select all intelligence modules you want loaded into your personal command center.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {AI_MODULES_LIST.map((mod) => {
                    const isSelected = selectedModules.includes(mod.id);
                    const ModIcon = mod.icon;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => toggleModule(mod.id)}
                        className={`text-left p-4 rounded-2xl transition-all border ${
                          isSelected
                            ? 'bg-indigo-50/80 border-indigo-300 shadow-clay-card'
                            : 'bg-gray-50/70 border-gray-200 hover:bg-gray-100/80 opacity-70'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                                isSelected ? 'bg-indigo-600 text-white shadow-clay-button' : 'bg-gray-200 text-gray-600'
                              }`}
                            >
                              <ModIcon className="w-4 h-4" />
                            </div>
                            <div>
                              <h4 className="text-sm font-bold text-clay-text">{mod.label}</h4>
                              <p className="text-xs text-clay-text-muted leading-tight mt-0.5">{mod.desc}</p>
                            </div>
                          </div>
                          <div
                            className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs font-bold ${
                              isSelected
                                ? 'bg-indigo-600 border-indigo-600 text-white'
                                : 'border-gray-300 text-transparent'
                            }`}
                          >
                            ✓
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </ClayCard>
            </motion.div>
          )}

          {/* STEP 7 — ZENITH INITIALIZATION COMPLETE */}
          {currentStep === 7 && (
            <motion.div
              key="step7"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <ClayCard className="p-6 sm:p-10 space-y-6 text-center relative overflow-hidden">
                {/* Glow Backdrop */}
                <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 via-transparent to-transparent pointer-events-none" />

                <div className="w-16 h-16 rounded-3xl bg-indigo-600 flex items-center justify-center text-white mx-auto shadow-clay-button animate-pulse">
                  <Cpu className="w-8 h-8" />
                </div>

                <div>
                  <span className="text-xs font-mono font-bold tracking-widest text-emerald-600 uppercase bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">
                    ZENITH INITIALIZATION COMPLETE
                  </span>
                  <h2 className="text-3xl font-black text-clay-text tracking-tight mt-3">
                    Neural Profile Synchronized
                  </h2>
                  <p className="text-sm text-clay-text-muted max-w-md mx-auto mt-1">
                    Your personal intelligence OS has calibrated its neural cache for {preferredName || name || 'Boss'}.
                  </p>
                </div>

                {/* Structured Terminal Summary */}
                <div className="bg-gray-900 text-left p-5 sm:p-6 rounded-2xl font-mono text-xs text-gray-200 border border-gray-800 shadow-2xl space-y-3">
                  <div className="flex items-center justify-between border-b border-gray-800 pb-2">
                    <span className="text-indigo-400 font-bold">ZENITH PROFILE INITIALIZED</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" /> ONLINE
                    </span>
                  </div>

                  <div className="space-y-1.5 pt-1 text-gray-300">
                    <p>
                      <span className="text-gray-500">User:</span> <strong className="text-white">{preferredName || name || 'Alex'}</strong>
                    </p>
                    <p>
                      <span className="text-gray-500">Education:</span>{' '}
                      <strong className="text-indigo-300">{branch || 'Computer Science & AI'}</strong> @ {institution || 'Institute of Advanced Science'}
                    </p>
                    <p>
                      <span className="text-gray-500">Current Focus:</span>{' '}
                      <strong className="text-emerald-300">
                        {currentSkillsInput.split(',')[0]?.trim() || 'AI Systems'} + {learningSkillsInput.split(',')[0]?.trim() || 'Distributed Core'}
                      </strong>
                    </p>
                  </div>

                  <div className="border-t border-gray-800 pt-2 space-y-1">
                    <span className="text-gray-500 block">Primary Goals:</span>
                    <p className="text-gray-300">01 — {shortTermGoals.split(',')[0]?.trim() || 'Improve programming & AI systems'}</p>
                    <p className="text-gray-300">02 — {academicGoals || 'Complete current semester with top honors'}</p>
                    <p className="text-gray-300">03 — {longTermGoals.split(',')[0]?.trim() || 'Build state-of-the-art AI systems'}</p>
                  </div>

                  <div className="border-t border-gray-800 pt-3 flex items-center justify-between">
                    <span className="text-gray-400 font-bold uppercase tracking-wider">ZENITH PERSONALIZATION</span>
                    <span className="text-lg font-black text-indigo-400">94%</span>
                  </div>
                </div>

                <div className="pt-2">
                  <ClayButton
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    onClick={handleCompleteInitialization}
                    className="w-full py-4 text-base font-extrabold tracking-wider bg-indigo-600 hover:bg-indigo-700 text-white shadow-clay-button"
                  >
                    {isSubmitting ? 'CALIBRATING CORE...' : 'ENTER ZENITH'}
                  </ClayButton>
                </div>
              </ClayCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation Footer */}
      {currentStep < 7 && (
        <div className="max-w-3xl w-full mx-auto flex items-center justify-between pt-4 border-t border-gray-200">
          <button
            type="button"
            disabled={currentStep === 1}
            onClick={handlePrev}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
              currentStep === 1
                ? 'opacity-30 cursor-not-allowed text-clay-text-muted'
                : 'bg-clay-card hover:bg-gray-200 text-clay-text shadow-clay-button'
            }`}
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>

          <span className="text-xs font-mono font-bold text-clay-text-muted">
            Step {currentStep} of 6
          </span>

          <button
            type="button"
            onClick={handleNext}
            className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-indigo-600 hover:bg-indigo-700 text-white shadow-clay-button transition-all"
          >
            {currentStep === 6 ? 'Finalize' : 'Continue'} <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export default Onboarding;
