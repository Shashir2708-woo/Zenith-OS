import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Tv,
  Sparkles,
  Play,
  RotateCcw,
  Clock,
  Heart,
  Star,
  Coffee,
  CheckCircle2,
  Filter,
  Smile,
} from 'lucide-react';
import { ClayCard } from '../components/common/ClayCard';
import { ClayButton } from '../components/common/ClayButton';
import { ClayBadge } from '../components/common/ClayBadge';
import { ANIME_CATALOG } from '../data/seedData';
import { useSystem } from '../context/SystemContext';
import { AnimeRecommendation } from '../types/academic';

export const AnimeRecovery: React.FC = () => {
  const { playTactileSound, addToast } = useSystem();

  const [breakWindowMinutes, setBreakWindowMinutes] = useState<number>(24);
  const [selectedGenre, setSelectedGenre] = useState<string>('All');
  const [selectedMood, setSelectedMood] = useState<string>('All');
  const [currentAnimeIndex, setCurrentAnimeIndex] = useState<number>(0);
  const [isBreakActive, setIsBreakActive] = useState<boolean>(false);
  const [breakSecondsLeft, setBreakSecondsLeft] = useState<number>(24 * 60);

  const genres = ['All', 'Fantasy', 'Sci-Fi', 'Action', 'Science', 'Drama', 'Calm'];
  const moods = ['All', 'Calm & Contemplative', 'High Intellect & Sci-Fi', 'Dopamine Boost & Action', 'First-Principles Science'];

  const filteredCatalog = useMemo(() => {
    return ANIME_CATALOG.filter((anime) => {
      if (selectedGenre !== 'All' && !anime.genre.includes(selectedGenre)) return false;
      if (selectedMood === 'Calm & Contemplative' && !anime.genre.includes('Calm') && !anime.tags.includes('Chill')) return false;
      if (selectedMood === 'High Intellect & Sci-Fi' && !anime.genre.includes('Sci-Fi') && !anime.genre.includes('Intellectual')) return false;
      if (selectedMood === 'Dopamine Boost & Action' && !anime.genre.includes('Action') && !anime.genre.includes('Comedy')) return false;
      if (selectedMood === 'First-Principles Science' && !anime.genre.includes('Science') && !anime.genre.includes('Engineering')) return false;
      return true;
    });
  }, [selectedGenre, selectedMood]);

  const activeAnimeList = filteredCatalog.length > 0 ? filteredCatalog : ANIME_CATALOG;
  const currentAnime: AnimeRecommendation = activeAnimeList[currentAnimeIndex % activeAnimeList.length] || ANIME_CATALOG[0];

  const handleNextRecommendation = () => {
    playTactileSound('pop');
    setCurrentAnimeIndex((prev) => (prev + 1) % activeAnimeList.length);
    addToast({
      type: 'info',
      title: 'Alternative Calibrated',
      message: 'New recovery title matched to your cognitive state.',
    });
  };

  const handleStartBreak = () => {
    playTactileSound('zenith');
    setIsBreakActive(true);
    setBreakSecondsLeft(breakWindowMinutes * 60);
    addToast({
      type: 'zenith',
      title: 'Rest Protocol Initiated',
      message: `Enjoy ${currentAnime.title}. Operating system in low-power surveillance mode.`,
    });
  };

  const handleEndBreak = () => {
    playTactileSound('pop');
    setIsBreakActive(false);
    addToast({
      type: 'success',
      title: 'Break Concluded',
      message: 'Prefrontal cortex recharged. Ready to resume high-bandwidth execution, Boss.',
    });
  };

  return (
    <div className="space-y-7">
      {/* 1. Header & Module Overview */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-2xl font-black text-slate-800 font-heading">
              Tactical Anime Recovery
            </h2>
            <ClayBadge variant="purple">DOPAMINE REBALANCE</ClayBadge>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Intelligent break duration matchmaking designed to de-stress the prefrontal cortex without derailing flow.
          </p>
        </div>

        {/* Break Duration Selector */}
        <div className="flex items-center gap-2 bg-[#EAF0F6] p-1.5 rounded-full shadow-clay-inset">
          <Clock className="w-4 h-4 text-slate-500 ml-2" />
          {[15, 24, 30, 45].map((mins) => (
            <button
              key={mins}
              onClick={() => {
                playTactileSound('click');
                setBreakWindowMinutes(mins);
              }}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                breakWindowMinutes === mins
                  ? 'bg-white text-indigo-600 shadow-clay-sm font-black'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {mins}m
            </button>
          ))}
        </div>
      </div>

      {/* 2. Interactive Filter Bar */}
      <ClayCard padding="sm" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-slate-600">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-indigo-600" />
            <span>GENRE FILTER:</span>
            <div className="flex flex-wrap gap-1.5">
              {genres.map((g) => (
                <button
                  key={g}
                  onClick={() => {
                    playTactileSound('click');
                    setSelectedGenre(g);
                    setCurrentAnimeIndex(0);
                  }}
                  className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedGenre === g
                      ? 'bg-indigo-600 text-white shadow-clay-button'
                      : 'bg-gray-100 hover:bg-gray-200 text-slate-600 shadow-inner'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Smile className="w-4 h-4 text-amber-500" />
            <span>MOOD:</span>
            <select
              value={selectedMood}
              onChange={(e) => {
                playTactileSound('click');
                setSelectedMood(e.target.value);
                setCurrentAnimeIndex(0);
              }}
              className="bg-gray-100 text-slate-700 font-bold px-3 py-1 rounded-xl shadow-inner text-xs border border-gray-200 focus:outline-none"
            >
              {moods.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>
      </ClayCard>

      {/* 3. Break Window Match Banner */}
      <ClayCard padding="sm" className="bg-[#EAF0F6] shadow-clay-inset border border-white/60 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-purple-100 text-purple-700 shadow-clay-sm">
            <Coffee className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              {breakWindowMinutes}-Minute Break Slot Activated
            </span>
            <p className="text-[11px] text-slate-500">
              Optimal runtime match for episode pacing & mental resets.
            </p>
          </div>
        </div>

        <ClayBadge variant="emerald">{currentAnime.matchScore}% MATCH SCORE</ClayBadge>
      </ClayCard>

      {/* 4. Main Anime Recommendation Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left: Visual Poster & Match (5 cols) */}
        <ClayCard className="lg:col-span-5 p-0 overflow-hidden space-y-4">
          <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-800">
            <img
              src={currentAnime.imageUrl}
              alt={currentAnime.title}
              className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-indigo-300">
                {currentAnime.romajiTitle || 'MASTER RECOMMENDATION'}
              </span>
              <h3 className="text-xl sm:text-2xl font-black font-heading leading-tight drop-shadow-md">
                {currentAnime.title}
              </h3>
            </div>
          </div>

          <div className="p-6 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-500">Episode Length</span>
              <span className="text-slate-800 font-mono">~{currentAnime.episodeDurationMinutes} minutes</span>
            </div>
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-500">Curator Rating</span>
              <span className="text-amber-600 flex items-center gap-1 font-mono">
                <Star className="w-3.5 h-3.5 fill-current" /> {currentAnime.rating}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {currentAnime.genre.map((g) => (
                <ClayBadge key={g} variant="subtle" size="sm">
                  {g}
                </ClayBadge>
              ))}
            </div>
          </div>
        </ClayCard>

        {/* Right: Deconstruction & Controls (7 cols) */}
        <ClayCard className="lg:col-span-7 space-y-6">
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                Recommendation Rationale
              </span>
              <h4 className="text-lg font-bold text-slate-800 font-heading mt-0.5">
                Why this fits your available break window:
              </h4>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed font-sans p-4 rounded-2xl bg-[#EAF0F6] shadow-clay-inset border border-white/60">
              “{currentAnime.whyRecommended}”
            </p>

            <div>
              <h5 className="text-xs font-bold uppercase text-slate-500 tracking-wider mb-1">
                Synopsis
              </h5>
              <p className="text-xs text-slate-600 leading-relaxed">
                {currentAnime.synopsis}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {currentAnime.tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold shadow-clay-sm"
                >
                  #{t}
                </span>
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-3">
            {!isBreakActive ? (
              <ClayButton
                variant="primary"
                size="lg"
                soundType="zenith"
                onClick={handleStartBreak}
                leftIcon={<Play className="w-4 h-4" />}
              >
                Start Break
              </ClayButton>
            ) : (
              <ClayButton
                variant="danger"
                size="lg"
                onClick={handleEndBreak}
                leftIcon={<CheckCircle2 className="w-4 h-4" />}
              >
                End Break & Resume Work
              </ClayButton>
            )}

            <ClayButton
              variant="secondary"
              size="lg"
              onClick={handleNextRecommendation}
              leftIcon={<RotateCcw className="w-4 h-4 text-indigo-600" />}
            >
              Another Recommendation
            </ClayButton>
          </div>
        </ClayCard>
      </div>
    </div>
  );
};

export default AnimeRecovery;
