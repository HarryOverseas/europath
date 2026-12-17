import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Award,
  BookOpen,
  Stethoscope,
  GraduationCap,
  Briefcase,
  Plane,
  Sparkles,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Search,
  X,
  Star,
  Quote,
  Heart,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import {
  STORY_CATEGORIES,
  SUCCESS_STORIES,
  StoryCategoryId,
  SuccessStory,
} from '../data/successStories';

interface SuccessStoriesProps {
  onSelectPathway?: (service: string, languageCourse?: string) => void;
}

const CATEGORY_ICONS: Record<StoryCategoryId, React.ElementType> = {
  all: Sparkles,
  deutsch: BookOpen,
  nursing: Stethoscope,
  student: GraduationCap,
  work: Briefcase,
  'family-arrival': Plane,
};

const CATEGORY_BADGE_STYLES: Record<Exclude<StoryCategoryId, 'all'>, string> = {
  deutsch: 'bg-amber-100 text-amber-800 border-amber-200',
  nursing: 'bg-rose-100 text-rose-800 border-rose-200',
  student: 'bg-blue-100 text-blue-800 border-blue-200',
  work: 'bg-purple-100 text-purple-800 border-purple-200',
  'family-arrival': 'bg-emerald-100 text-emerald-800 border-emerald-200',
};

function useAnimatedCounter(target: number, active: boolean, durationMs = 1100): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    let frameId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [target, active, durationMs]);

  return value;
}

export default function SuccessStories({ onSelectPathway }: SuccessStoriesProps) {
  const [activeCategory, setActiveCategory] = useState<StoryCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHoveringSpotlight, setIsHoveringSpotlight] = useState(false);
  const [showAllInAllTab, setShowAllInAllTab] = useState(false);
  const [selectedStoryModal, setSelectedStoryModal] = useState<SuccessStory | null>(null);
  const [inspiredIds, setInspiredIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('harry_inspired_stories');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement | null>(null);

  // Observe stats strip for count-up animation
  useEffect(() => {
    const node = statsRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setStatsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const visasCount = useAnimatedCounter(500, statsVisible);
  const passRateCount = useAnimatedCounter(98, statsVisible);
  const citiesCount = useAnimatedCounter(18, statsVisible);

  // Compute category counts dynamically
  const categoryCounts = useMemo(() => {
    const counts: Record<StoryCategoryId, number> = {
      all: SUCCESS_STORIES.length,
      deutsch: 0,
      nursing: 0,
      student: 0,
      work: 0,
      'family-arrival': 0,
    };
    for (const story of SUCCESS_STORIES) {
      counts[story.category] += 1;
    }
    return counts;
  }, []);

  // Filter stories by category + live search query
  const filteredStories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SUCCESS_STORIES.filter((story) => {
      const matchesCat = activeCategory === 'all' || story.category === activeCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      const searchable = [
        story.name,
        story.originCity,
        story.destinationCity,
        story.destinationState,
        story.programTitle,
        story.outcomeBadge,
        story.germanLevel,
        story.categoryLabel,
        story.quote,
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(query);
    });
  }, [activeCategory, searchQuery]);

  // Reset spotlight index safely when filter changes
  useEffect(() => {
    setSpotlightIndex(0);
    setActiveMilestoneIdx(0);
  }, [activeCategory, searchQuery]);

  // Auto-advance spotlight carousel
  useEffect(() => {
    if (!isAutoPlaying || isHoveringSpotlight || selectedStoryModal || filteredStories.length <= 1) {
      return;
    }
    const timer = setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % filteredStories.length);
      setActiveMilestoneIdx(0);
    }, 6500);
    return () => clearInterval(timer);
  }, [isAutoPlaying, isHoveringSpotlight, selectedStoryModal, filteredStories.length]);

  // Escape key closes modal
  useEffect(() => {
    if (!selectedStoryModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedStoryModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedStoryModal]);

  const activeCategoryMeta =
    STORY_CATEGORIES.find((cat) => cat.id === activeCategory) || STORY_CATEGORIES[0];

  const spotlightStory =
    filteredStories[spotlightIndex % Math.max(filteredStories.length, 1)] || null;

  const visibleGridStories = useMemo(() => {
    if (activeCategory === 'all' && !searchQuery.trim() && !showAllInAllTab) {
      return filteredStories.slice(0, 6);
    }
    return filteredStories;
  }, [activeCategory, searchQuery, showAllInAllTab, filteredStories]);

  const toggleInspire = (storyId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setInspiredIds((prev) => {
      const next = { ...prev, [storyId]: !prev[storyId] };
      try {
        localStorage.setItem('harry_inspired_stories', JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const getInspireCount = (story: SuccessStory) => {
    // Deterministic base applause count + user toggle
    const hash = story.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const base = 24 + (hash % 45);
    return base + (inspiredIds[story.id] ? 1 : 0);
  };

  const handleStartSimilarJourney = (story: SuccessStory) => {
    setSelectedStoryModal(null);
    if (onSelectPathway) {
      onSelectPathway(story.enquiryService, story.enquiryLanguage);
    }
    const el = document.getElementById('enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePrevSpotlight = () => {
    if (filteredStories.length === 0) return;
    setSpotlightIndex((prev) => (prev - 1 + filteredStories.length) % filteredStories.length);
    setActiveMilestoneIdx(0);
  };

  const handleNextSpotlight = () => {
    if (filteredStories.length === 0) return;
    setSpotlightIndex((prev) => (prev + 1) % filteredStories.length);
    setActiveMilestoneIdx(0);
  };

  return (
    <section
      id="stories"
      className="py-20 bg-gradient-to-b from-white via-slate-50 to-white border-t border-slate-200 relative overflow-hidden"
    >
      {/* Subtle decorative background accents */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 -left-24 w-80 h-80 bg-brand-navy/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-brand-navy font-semibold text-sm uppercase tracking-widest bg-brand-navy/10 px-3.5 py-1.5 rounded-full inline-flex items-center space-x-1.5">
            <Award className="w-4 h-4 text-brand-gold" />
            <span>Proven Outcomes Across Every Pathway</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 tracking-tight">
            Real Success Stories From India to Germany
          </h2>
          <p className="text-slate-600 mt-3 text-base sm:text-lg leading-relaxed">
            Explore verified journeys across our German Language Academy, Nursing Placements, Student Visas, Chancenkarte & Work Permits, and Family Arrival Support.
          </p>
        </div>

        {/* Live Animated Impact Metrics Strip */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
        >
          <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-brand-navy/10 text-brand-navy flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">{visasCount}+</p>
              <p className="text-xs text-slate-500 font-medium">Visas & Placements Guided</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">{passRateCount}%</p>
              <p className="text-xs text-slate-500 font-medium">Goethe & Telc Pass Rate</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">{citiesCount}+</p>
              <p className="text-xs text-slate-500 font-medium">German Cities Settled</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-brand-gold/15 text-brand-dark flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-6 h-6 text-brand-gold" />
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {SUCCESS_STORIES.length}
              </p>
              <p className="text-xs text-slate-500 font-medium">Featured Stories (5 Tracks)</p>
            </div>
          </div>
        </div>

        {/* Interactive Option Tabs & Live Search Filter */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4 sm:p-5 mb-10 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Option Tabs */}
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Success story pathway options"
            >
              {STORY_CATEGORIES.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.id];
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                      isActive
                        ? 'bg-brand-dark text-white border-brand-dark shadow-md scale-[1.02]'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 ${
                        isActive ? 'text-brand-gold' : 'text-slate-500'
                      }`}
                    />
                    <span>{cat.shortLabel}</span>
                    <span
                      className={`text-[11px] px-1.5 py-0.5 rounded-full font-bold ${
                        isActive
                          ? 'bg-brand-gold text-brand-dark'
                          : 'bg-slate-200/80 text-slate-700'
                      }`}
                    >
                      {categoryCounts[cat.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live Search Box */}
            <div className="relative w-full lg:w-72 flex-shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search city, exam, or name..."
                aria-label="Search success stories"
                className="w-full pl-10 pr-9 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-brand-gold transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Active Track Tagline */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-3 border-t border-slate-100 text-xs text-slate-600">
            <div className="flex items-center space-x-2">
              <span className="inline-block w-2 h-2 rounded-full bg-brand-gold" />
              <span className="font-medium text-slate-800">{activeCategoryMeta.label}:</span>
              <span>{activeCategoryMeta.tagline}</span>
            </div>
            <span className="text-slate-500 font-medium">
              Showing {filteredStories.length} {filteredStories.length === 1 ? 'story' : 'stories'}
            </span>
          </div>
        </div>

        {/* Empty State if Search Has No Matches */}
        {filteredStories.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center shadow-sm">
            <Search className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900">
              No stories matched "{searchQuery}"
            </h3>
            <p className="text-sm text-slate-500 mt-1 mb-5">
              Try searching for a German city (Berlin, Munich, Aachen), level (B1, B2, A1), or reset filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="bg-brand-dark hover:bg-brand-navy text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition"
            >
              Reset Story Filters
            </button>
          </div>
        ) : (
          <>
            {/* Interactive Spotlight Carousel */}
            {spotlightStory && (
              <div
                key={`spotlight-${spotlightStory.id}`}
                onMouseEnter={() => setIsHoveringSpotlight(true)}
                onMouseLeave={() => setIsHoveringSpotlight(false)}
                className="bg-gradient-to-br from-brand-dark via-slate-900 to-brand-navy rounded-3xl p-6 sm:p-8 lg:p-10 text-white shadow-xl border border-slate-800 mb-12 relative overflow-hidden animate-fade-slide-up"
              >
                {/* Decorative Grid */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:18px_18px] pointer-events-none" />

                {/* Top Spotlight Controls */}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
                  <div className="flex items-center space-x-2.5">
                    <span className="bg-brand-gold text-brand-dark text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                      Featured Spotlight
                    </span>
                    <span className="text-xs text-slate-300 font-medium">
                      {spotlightStory.categoryLabel}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => setIsAutoPlaying((prev) => !prev)}
                      className="bg-white/10 hover:bg-white/20 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-medium inline-flex items-center space-x-1.5 transition border border-white/10"
                      title={isAutoPlaying ? 'Pause auto-rotation' : 'Resume auto-rotation'}
                    >
                      {isAutoPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5 text-brand-gold" />
                          <span className="hidden sm:inline">Auto-Play On</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 text-brand-gold" />
                          <span className="hidden sm:inline">Paused</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handlePrevSpotlight}
                      aria-label="Previous featured story"
                      className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-lg transition border border-white/10"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <span className="text-xs font-semibold text-slate-300 px-1.5 tabular-nums">
                      {spotlightIndex + 1} / {filteredStories.length}
                    </span>

                    <button
                      type="button"
                      onClick={handleNextSpotlight}
                      aria-label="Next featured story"
                      className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-lg transition border border-white/10"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Spotlight Content Grid */}
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left: Candidate & Quote */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex items-center space-x-4">
                      <div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${spotlightStory.avatarBg} flex items-center justify-center text-white font-extrabold text-xl shadow-lg border-2 border-white/20 flex-shrink-0`}
                      >
                        {spotlightStory.initials}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-2xl font-extrabold text-white">
                            {spotlightStory.name}
                          </h3>
                          <span className="inline-flex items-center space-x-1 text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2.5 py-0.5 rounded-full">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Verified {spotlightStory.year}</span>
                          </span>
                        </div>
                        <p className="text-sm text-brand-lightGold font-medium mt-0.5">
                          {spotlightStory.programTitle}
                        </p>
                        <div className="flex items-center space-x-2 text-xs text-slate-300 mt-1">
                          <MapPin className="w-3.5 h-3.5 text-brand-gold" />
                          <span>
                            {spotlightStory.originCity} →{' '}
                            <strong className="text-white">
                              {spotlightStory.destinationCity}, {spotlightStory.destinationState}
                            </strong>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 relative">
                      <Quote className="w-6 h-6 text-brand-gold/40 mb-2" />
                      <p className="text-slate-100 text-sm sm:text-base leading-relaxed italic">
                        "{spotlightStory.quote}"
                      </p>
                    </div>

                    {/* Key Metrics Row */}
                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                        <span className="text-[11px] text-slate-400 block">Timeline</span>
                        <span className="text-sm font-bold text-white mt-0.5 block">
                          {spotlightStory.timelineTotal}
                        </span>
                      </div>
                      <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                        <span className="text-[11px] text-slate-400 block">German Level</span>
                        <span className="text-sm font-bold text-brand-gold mt-0.5 block">
                          {spotlightStory.germanLevel}
                        </span>
                      </div>
                      <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                        <span className="text-[11px] text-slate-400 block">
                          {spotlightStory.keyMetricLabel}
                        </span>
                        <span className="text-sm font-bold text-emerald-300 mt-0.5 block truncate" title={spotlightStory.keyMetricValue}>
                          {spotlightStory.keyMetricValue}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => handleStartSimilarJourney(spotlightStory)}
                        className="bg-brand-gold hover:bg-brand-lightGold text-brand-dark font-bold px-5 py-3 rounded-xl text-sm inline-flex items-center space-x-2 transition shadow-lg"
                      >
                        <span>Start Similar Journey</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedStoryModal(spotlightStory)}
                        className="bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-3 rounded-xl text-sm border border-white/15 transition"
                      >
                        Read Full Case Study
                      </button>
                    </div>
                  </div>

                  {/* Right: Interactive 4-Step Journey Explorer */}
                  <div className="lg:col-span-5 bg-slate-950/50 border border-white/10 rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-brand-gold">
                        Interactive Journey Timeline
                      </h4>
                      <span className="text-[11px] text-slate-400">Click any step</span>
                    </div>

                    <div className="space-y-2.5">
                      {spotlightStory.milestones.map((milestone, idx) => {
                        const isSelected = activeMilestoneIdx === idx;
                        return (
                          <button
                            key={milestone.phase}
                            type="button"
                            onClick={() => setActiveMilestoneIdx(idx)}
                            className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                              isSelected
                                ? 'bg-brand-gold/15 border-brand-gold/60 shadow-sm'
                                : 'bg-white/5 border-white/10 hover:bg-white/10'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2.5">
                                <span
                                  className={`w-6 h-6 rounded-full text-xs font-extrabold flex items-center justify-center ${
                                    isSelected
                                      ? 'bg-brand-gold text-brand-dark'
                                      : 'bg-white/15 text-slate-200'
                                  }`}
                                >
                                  {idx + 1}
                                </span>
                                <span className="text-sm font-bold text-white">
                                  {milestone.phase}
                                </span>
                              </div>
                              <span className="text-[11px] font-semibold text-brand-lightGold">
                                {milestone.timing}
                              </span>
                            </div>
                            {isSelected && (
                              <p className="text-xs text-slate-200 mt-2 pl-8 leading-relaxed">
                                {milestone.detail}
                              </p>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/10 text-xs text-slate-300">
                      <span className="font-semibold text-brand-gold">Challenge Solved: </span>
                      {spotlightStory.challengeSolved}
                    </div>
                  </div>
                </div>

                {/* Slide Selector Dots */}
                {filteredStories.length > 1 && (
                  <div className="relative z-10 flex items-center justify-center gap-1.5 mt-6 pt-4 border-t border-white/10">
                    {filteredStories.map((story, idx) => (
                      <button
                        key={story.id}
                        type="button"
                        onClick={() => {
                          setSpotlightIndex(idx);
                          setActiveMilestoneIdx(0);
                        }}
                        aria-label={`Spotlight ${story.name}`}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          idx === spotlightIndex
                            ? 'w-8 bg-brand-gold'
                            : 'w-2 bg-white/25 hover:bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Dynamic Grid of Stories (Always 3+ per individual option) */}
            <div
              key={`grid-${activeCategory}-${searchQuery}`}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 animate-fade-slide-up"
            >
              {visibleGridStories.map((story) => {
                const badgeStyle = CATEGORY_BADGE_STYLES[story.category];
                const isInspired = !!inspiredIds[story.id];
                const inspireCount = getInspireCount(story);

                return (
                  <article
                    key={story.id}
                    onClick={() => setSelectedStoryModal(story)}
                    className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-slate-200/90 hover:border-brand-gold/60 transition-all duration-300 flex flex-col justify-between group cursor-pointer hover:-translate-y-1"
                  >
                    <div>
                      {/* Top Category + Outcome Badge */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${badgeStyle}`}
                        >
                          {story.categoryLabel}
                        </span>
                        <div className="flex items-center space-x-0.5 text-amber-400" aria-label={`${story.rating} out of 5 stars`}>
                          {Array.from({ length: story.rating }).map((_, idx) => (
                            <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>
                      </div>

                      {/* Profile Header */}
                      <div className="flex items-center space-x-3.5 mb-4">
                        <div
                          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${story.avatarBg} flex items-center justify-center text-white font-extrabold text-sm shadow flex-shrink-0`}
                        >
                          {story.initials}
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-navy transition truncate">
                            {story.name}
                          </h3>
                          <p className="text-xs text-slate-500 truncate">
                            {story.programTitle}
                          </p>
                        </div>
                      </div>

                      {/* Route Pill */}
                      <div className="flex items-center justify-between bg-slate-50 border border-slate-200/70 rounded-xl px-3 py-2 mb-4 text-xs">
                        <span className="text-slate-600 font-medium truncate">
                          {story.originCity}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-brand-gold mx-2 flex-shrink-0" />
                        <span className="text-brand-dark font-bold truncate">
                          {story.destinationCity}, DE
                        </span>
                      </div>

                      {/* Outcome Highlight */}
                      <div className="mb-4 flex flex-wrap gap-2">
                        <span className="inline-flex items-center space-x-1 text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-lg">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{story.outcomeBadge}</span>
                        </span>
                        <span className="inline-flex items-center space-x-1 text-xs font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg">
                          <Clock className="w-3.5 h-3.5 text-slate-500" />
                          <span>{story.timelineTotal}</span>
                        </span>
                      </div>

                      {/* Quote */}
                      <p className="text-slate-600 text-sm leading-relaxed line-clamp-4 mb-4">
                        "{story.quote}"
                      </p>
                    </div>

                    {/* Card Footer Actions */}
                    <div className="pt-4 mt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={(e) => toggleInspire(story.id, e)}
                        className={`inline-flex items-center space-x-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition ${
                          isInspired
                            ? 'bg-rose-50 text-rose-600 border-rose-200'
                            : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                        title="Celebrate this story"
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${isInspired ? 'fill-current' : ''}`}
                        />
                        <span>{inspireCount}</span>
                      </button>

                      <div className="flex items-center space-x-3">
                        <span className="text-xs font-bold text-brand-navy group-hover:text-brand-gold transition inline-flex items-center space-x-1">
                          <span>View Journey</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Expand / Collapse All Stories Toggle in All Pathways View */}
            {activeCategory === 'all' && !searchQuery.trim() && filteredStories.length > 6 && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllInAllTab((prev) => !prev)}
                  className="bg-white hover:bg-brand-dark text-brand-dark hover:text-white border border-slate-300 hover:border-brand-dark font-bold px-7 py-3.5 rounded-xl text-sm shadow-sm transition inline-flex items-center space-x-2"
                >
                  <span>
                    {showAllInAllTab
                      ? 'Show Top 6 Stories'
                      : `Explore All ${filteredStories.length} Success Stories`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}

        {/* Bottom Pathway Quick-Jump Banner */}
        <div className="mt-14 bg-brand-dark rounded-3xl p-7 sm:p-9 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg border border-slate-800">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">
              Write Your Own Germany Story
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold mt-1.5">
              Ready to Start Your Deutsch, Nursing, Student, or Relocation Journey?
            </h3>
            <p className="text-slate-300 text-sm mt-1.5 max-w-2xl">
              Book a free 1-on-1 profile evaluation with our Anantapur & Germany mentors and get your customized step-by-step timeline.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const el = document.getElementById('enquiry');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full md:w-auto flex-shrink-0 bg-brand-gold hover:bg-brand-lightGold text-brand-dark font-bold px-7 py-3.5 rounded-xl text-sm shadow-lg transition inline-flex items-center justify-center space-x-2"
          >
            <span>Get Free Roadmap</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Story Case Study Modal */}
      {selectedStoryModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-modal-title"
          onClick={() => setSelectedStoryModal(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 animate-fade-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-brand-dark to-brand-navy text-white p-6 sm:p-7 rounded-t-3xl relative">
              <button
                type="button"
                onClick={() => setSelectedStoryModal(null)}
                aria-label="Close story details"
                className="absolute top-5 right-5 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center space-x-4 pr-10">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${selectedStoryModal.avatarBg} flex items-center justify-center text-white font-extrabold text-lg shadow-lg border border-white/20 flex-shrink-0`}
                >
                  {selectedStoryModal.initials}
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gold">
                    {selectedStoryModal.categoryLabel} · {selectedStoryModal.year}
                  </span>
                  <h3 id="story-modal-title" className="text-xl sm:text-2xl font-extrabold mt-0.5">
                    {selectedStoryModal.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300">
                    {selectedStoryModal.originCity} → {selectedStoryModal.destinationCity},{' '}
                    {selectedStoryModal.destinationState}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-7 space-y-6">
              {/* Summary Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                  <span className="text-[11px] text-slate-500 font-medium block">Outcome</span>
                  <span className="text-sm font-bold text-emerald-700 mt-0.5 block">
                    {selectedStoryModal.outcomeBadge}
                  </span>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                  <span className="text-[11px] text-slate-500 font-medium block">German Level</span>
                  <span className="text-sm font-bold text-brand-navy mt-0.5 block">
                    {selectedStoryModal.germanLevel}
                  </span>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                  <span className="text-[11px] text-slate-500 font-medium block">
                    Total Timeline
                  </span>
                  <span className="text-sm font-bold text-slate-900 mt-0.5 block">
                    {selectedStoryModal.timelineTotal}
                  </span>
                </div>
              </div>

              {/* Quote */}
              <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 sm:p-5">
                <p className="text-slate-800 text-sm sm:text-base italic leading-relaxed">
                  "{selectedStoryModal.quote}"
                </p>
              </div>

              {/* Challenge Solved */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Key Challenge Overcome
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {selectedStoryModal.challengeSolved}
                </p>
              </div>

              {/* Chronological Milestones */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Step-by-Step Journey Breakdown
                </h4>
                <div className="space-y-3">
                  {selectedStoryModal.milestones.map((m, idx) => (
                    <div
                      key={m.phase}
                      className="flex items-start space-x-3.5 bg-slate-50 border border-slate-200/80 rounded-xl p-3.5"
                    >
                      <span className="w-6 h-6 rounded-full bg-brand-dark text-brand-gold text-xs font-extrabold flex items-center justify-center flex-shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-bold text-slate-900">{m.phase}</span>
                          <span className="text-[11px] font-semibold bg-white border border-slate-200 px-2 py-0.5 rounded-full text-slate-600">
                            {m.timing}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{m.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Footer CTA */}
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Pathway: <strong className="text-slate-800">{selectedStoryModal.enquiryService}</strong>
                </span>
                <div className="flex items-center space-x-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setSelectedStoryModal(null)}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStartSimilarJourney(selectedStoryModal)}
                    className="w-full sm:w-auto bg-brand-gold hover:bg-brand-lightGold text-brand-dark font-bold px-5 py-2.5 rounded-xl text-sm inline-flex items-center justify-center space-x-2 transition shadow"
                  >
                    <span>Enquire for This Path</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
