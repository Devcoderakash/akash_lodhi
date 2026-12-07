import { useEffect, useRef, useState } from 'react';
import type { FormEvent, PointerEvent as ReactPointerEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, ChevronDown, PawPrint, SlidersHorizontal, Volume2, VolumeX, X } from 'lucide-react';
import { PET_CONFIG } from '../config/pet.config';
import {
  MochiSoundController,
  loadSoundPreferences,
  type SoundPreferences,
} from '../lib/sound';
import {
  MOCHI_HOVER_LINES,
  MOCHI_INTRO,
  MOCHI_SUGGESTIONS,
  MOCHI_WELCOME,
  MOCHI_WELCOME_ACTIONS,
  getMochiReply,
  type MochiAction,
} from '../data/mochi';
import { MochiAvatar } from './MochiAvatar';
import { MochiCat } from './MochiCat';

export const MOCHI_OPEN_EVENT = 'mochi:open';
export const MOCHI_OPEN_PROJECT_EVENT = 'mochi:open-project';
export const MOCHI_SHOW_ALL_EVENT = 'mochi:show-all-projects';

interface ChatMessage {
  id: number;
  role: 'bot' | 'user';
  text: string;
  actions?: MochiAction[];
}

const INTRO_SEEN_KEY = 'mochi:intro-seen:v3';
const INTRO_DELAY_MS = 1600;
const INTRO_AUTO_HIDE_MS = 12000;

function hasSeenIntro() {
  try {
    return window.localStorage.getItem(INTRO_SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

function markIntroSeen() {
  try {
    window.localStorage.setItem(INTRO_SEEN_KEY, '1');
  } catch {
    // Private browsing can block storage; the intro will simply reappear.
  }
}

function ChatAction({ action }: { action: MochiAction }) {
  if (action.projectId || action.showAll) {
    return (
      <button
        type="button"
        onClick={() => {
          if (action.projectId) {
            window.dispatchEvent(
              new CustomEvent(MOCHI_OPEN_PROJECT_EVENT, {
                detail: { id: action.projectId },
              }),
            );
          } else {
            window.dispatchEvent(new CustomEvent(MOCHI_SHOW_ALL_EVENT));
          }
          window.dispatchEvent(new CustomEvent('mochi:close'));
        }}
        className="min-h-10 rounded-full border border-border bg-background px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-foreground transition-colors duration-300 hover:border-foreground hover:bg-muted-surface"
      >
        {action.label}
      </button>
    );
  }

  const external = action.href?.startsWith('http');

  return (
    <a
      href={action.href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      onClick={() => window.dispatchEvent(new CustomEvent('mochi:close'))}
      className="inline-flex min-h-10 items-center rounded-full border border-border bg-background px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-foreground transition-colors duration-300 hover:border-foreground hover:bg-muted-surface"
    >
      {action.label}
    </a>
  );
}

export function MochiAgent() {
  const reduceMotion = useReducedMotion() ?? false;
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 0, role: 'bot', text: MOCHI_WELCOME, actions: MOCHI_WELCOME_ACTIONS },
  ]);
  const [introVisible, setIntroVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [hoverLine, setHoverLine] = useState(0);
  const [sleeping, setSleeping] = useState(false);
  const [activity, setActivity] = useState(0);
  const [soundPrefs, setSoundPrefs] = useState<SoundPreferences>(() => loadSoundPreferences());
  const [mixerOpen, setMixerOpen] = useState(false);
  const soundRef = useRef<MochiSoundController | null>(null);
  const interactionCountRef = useRef(0);

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const catStageRef = useRef<HTMLSpanElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const logRef = useRef<HTMLDivElement | null>(null);
  const nextId = useRef(1);
  const replyTimer = useRef<number | null>(null);

  const wake = () => {
    setSleeping(false);
    setActivity((value) => value + 1);
  };

  const openPanel = () => {
    wake();
    setHovered(false);
    setIntroVisible(false);
    markIntroSeen();
    setOpen(true);
    if (soundPrefs.enabled) {
      void soundRef.current?.setEnabled(true);
      soundRef.current?.playCat('soft');
    }
  };

  const closePanel = () => {
    setOpen(false);
    window.setTimeout(() => triggerRef.current?.focus(), 180);
  };

  const dismissIntro = () => {
    setIntroVisible(false);
    markIntroSeen();
  };

  useEffect(() => {
    const openFromHeader = () => {
      wake();
      setHovered(false);
      setIntroVisible(false);
      markIntroSeen();
      setOpen(true);
    };
    const closeFromAction = () => setOpen(false);

    window.addEventListener(MOCHI_OPEN_EVENT, openFromHeader);
    window.addEventListener('mochi:close', closeFromAction);

    return () => {
      window.removeEventListener(MOCHI_OPEN_EVENT, openFromHeader);
      window.removeEventListener('mochi:close', closeFromAction);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    markIntroSeen();

    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const focusTimer = window.setTimeout(() => {
      if (isFinePointer) inputRef.current?.focus();
    }, 160);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        window.setTimeout(() => triggerRef.current?.focus(), 180);
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (open || hasSeenIntro()) return;

    const timer = window.setTimeout(() => setIntroVisible(true), INTRO_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!introVisible) return;

    const timer = window.setTimeout(() => {
      setIntroVisible(false);
      markIntroSeen();
    }, INTRO_AUTO_HIDE_MS);

    return () => window.clearTimeout(timer);
  }, [introVisible]);

  useEffect(() => {
    const controller = new MochiSoundController(loadSoundPreferences());
    soundRef.current = controller;
    return () => {
      controller.dispose();
      soundRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (open || introVisible || sleeping) return;

    const timer = window.setTimeout(() => {
      setSleeping(true);
      soundRef.current?.playCat('sleep');
    }, PET_CONFIG.sleepTimeoutMs);
    return () => window.clearTimeout(timer);
  }, [open, introVisible, sleeping, activity]);

  useEffect(() => {
    const log = logRef.current;
    if (!log) return;

    log.scrollTo({
      top: log.scrollHeight,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }, [messages, thinking, reduceMotion]);

  useEffect(() => {
    return () => {
      if (replyTimer.current) window.clearTimeout(replyTimer.current);
    };
  }, []);

  const toggleSound = async () => {
    const nextEnabled = !soundPrefs.enabled;
    setSoundPrefs((prev) => ({ ...prev, enabled: nextEnabled }));
    const controller = soundRef.current;
    if (!controller) return;
    await controller.setEnabled(nextEnabled);
    if (nextEnabled) {
      controller.playCat('welcome');
    }
  };

  const handleAmbientVolume = (value: number) => {
    setSoundPrefs((prev) => ({ ...prev, ambientVolume: value }));
    soundRef.current?.setAmbientVolume(value);
  };

  const handleSfxVolume = (value: number) => {
    setSoundPrefs((prev) => ({ ...prev, sfxVolume: value }));
    soundRef.current?.setSfxVolume(value);
  };

  const sendMessage = (rawInput: string) => {
    const text = rawInput.trim();
    if (!text || thinking) return;

    wake();
    interactionCountRef.current += 1;
    if (soundPrefs.enabled) {
      soundRef.current?.playCat(interactionCountRef.current % 3 === 0 ? 'playful' : 'purr');
    }

    const userMessage: ChatMessage = {
      id: nextId.current++,
      role: 'user',
      text,
    };
    const reply = getMochiReply(text);

    setMessages((current) => [...current, userMessage]);
    setInput('');
    setThinking(true);

    replyTimer.current = window.setTimeout(
      () => {
        setMessages((current) => [
          ...current,
          { id: nextId.current++, role: 'bot', ...reply },
        ]);
        setThinking(false);
        replyTimer.current = null;
      },
      reduceMotion ? 120 : 480,
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(input);
  };

  const handleCatEnter = () => {
    wake();
    setHoverLine((line) => (line + 1) % MOCHI_HOVER_LINES.length);
    setHovered(true);
    soundRef.current?.playCat('purr');
  };

  const resetCatLook = () => {
    setHovered(false);
    triggerRef.current?.style.setProperty('--mochi-look-x', '0px');
    triggerRef.current?.style.setProperty('--mochi-look-y', '0px');
  };

  const handleCatPointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (reduceMotion) return;

    const stage = catStageRef.current;
    const rect = stage?.getBoundingClientRect() ?? event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 3.4;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2.4;

    event.currentTarget.style.setProperty('--mochi-look-x', `${x.toFixed(2)}px`);
    event.currentTarget.style.setProperty('--mochi-look-y', `${y.toFixed(2)}px`);
  };

  return (
    <>
      <AnimatePresence>
        {!open ? (
          <motion.div
            key="mochi-pet"
            initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-3 right-3 z-50 flex flex-col items-end sm:bottom-5 sm:right-5"
          >
            <AnimatePresence mode="wait">
              {introVisible ? (
                <motion.aside
                  key="intro"
                  initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
                  aria-label="Mochi introduction"
                  className="relative mb-2 w-[min(264px,calc(100vw-1.5rem))] rounded-[18px] border border-border bg-background p-3.5 shadow-[0_18px_44px_-24px_rgb(0_0_0/0.28)]"
                >
                  <button
                    type="button"
                    onClick={dismissIntro}
                    aria-label="Dismiss Mochi introduction"
                    className="absolute right-1 top-1 inline-flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors duration-300 hover:bg-muted-surface hover:text-foreground"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <p className="flex items-center gap-1.5 pr-9 text-[13px] font-medium tracking-[-0.01em]">
                    {MOCHI_INTRO.title}
                    <PawPrint className="h-3.5 w-3.5 flex-none text-foreground" aria-hidden="true" />
                  </p>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted">{MOCHI_INTRO.body}</p>
                  <button
                    type="button"
                    onClick={openPanel}
                    className="link-underline mt-2.5 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.06em] text-foreground"
                  >
                    {MOCHI_INTRO.action}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1.5 right-6 h-3 w-3 rotate-45 border-b border-r border-border bg-background sm:right-10"
                  />
                </motion.aside>
              ) : hovered && !sleeping ? (
                <motion.div
                  key="hover"
                  initial={reduceMotion ? false : { opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
                  aria-hidden="true"
                  className="relative mb-2 max-w-[220px] rounded-[18px] border border-border bg-background px-3.5 py-2.5 text-[12px] leading-relaxed text-muted shadow-[0_18px_40px_-22px_rgb(0_0_0/0.28)]"
                >
                  <span className="flex items-start gap-2">
                    <PawPrint className="mt-0.5 h-3 w-3 flex-none text-foreground" aria-hidden="true" />
                    <span>{MOCHI_HOVER_LINES[hoverLine]}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1.5 right-6 h-3 w-3 rotate-45 border-b border-r border-border bg-background sm:right-10"
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>

            <div className="relative">
              {sleeping ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1 top-0 z-10 flex flex-col items-end font-mono text-[10px] font-medium text-muted"
                >
                  <span className="mochi-zzz">z</span>
                  <span className="mochi-zzz -mt-1 mr-1 text-[8px]">z</span>
                  <span className="mochi-zzz -mt-1 mr-2 text-[7px]">z</span>
                </div>
              ) : null}

              <button
                type="button"
                onClick={toggleSound}
                aria-label={soundPrefs.enabled ? 'Mute Mochi sound' : 'Enable Mochi sound'}
                aria-pressed={soundPrefs.enabled}
                title={soundPrefs.enabled ? 'Mute Mochi & ambient sound' : 'Enable Mochi & ambient sound'}
                className="absolute bottom-1 left-0 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-muted shadow-xs transition-colors duration-300 hover:border-foreground hover:text-foreground"
              >
                {soundPrefs.enabled ? (
                  <Volume2 className="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>

              <button
                ref={triggerRef}
                type="button"
                onClick={openPanel}
                onPointerEnter={handleCatEnter}
                onPointerLeave={resetCatLook}
                onPointerMove={handleCatPointerMove}
                onFocus={handleCatEnter}
                onBlur={resetCatLook}
                aria-label={`Open ${PET_CONFIG.name}, Akash’s portfolio cat`}
                aria-haspopup="dialog"
                aria-controls="mochi-panel"
                className="mochi-pet-button relative flex items-center justify-center rounded-[30px] text-foreground"
              >
                <span
                  ref={catStageRef}
                  className="relative flex h-[72px] w-[72px] items-center justify-center sm:h-[112px] sm:w-[112px]"
                >
                  <MochiCat
                    className="relative h-full w-full drop-shadow-[0_12px_16px_rgba(10,10,10,0.14)]"
                    animated={!reduceMotion}
                    mood={hovered ? 'curious' : sleeping ? 'sleepy' : 'idle'}
                  />
                </span>
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mochi-panel"
            role="dialog"
            aria-modal="false"
            aria-labelledby="mochi-title"
            initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-3 right-3 z-50 flex max-h-[min(84dvh,600px)] w-[calc(100vw-1.5rem)] max-w-[390px] flex-col overflow-hidden rounded-[22px] border border-border bg-background shadow-[0_28px_80px_-28px_rgb(0_0_0/0.35)] sm:bottom-6 sm:right-6"
          >
            <div className="relative shrink-0 overflow-hidden border-b border-border bg-muted-surface/60 p-3.5 sm:p-4">
              <div className="flex items-center gap-3">
                <span className="relative flex h-14 w-14 flex-none items-center justify-center rounded-[18px] border border-border bg-background shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] sm:h-16 sm:w-16">
                  <MochiCat className="h-[54px] w-[54px] sm:h-[62px] sm:w-[62px]" animated={!reduceMotion} mood="happy" />
                </span>
                <div className="min-w-0 flex-1">
                  <p id="mochi-title" className="flex items-center gap-1.5 text-sm font-medium tracking-[-0.01em]">
                    {PET_CONFIG.name}
                    <PawPrint className="h-3 w-3 text-muted" aria-hidden="true" />
                  </p>
                  <p className="label mt-0.5">Akash’s cat · portfolio guide</p>
                  <p className="mt-1 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-foreground" aria-hidden="true" />
                    Purring · here to help
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={toggleSound}
                    aria-label={soundPrefs.enabled ? 'Mute Mochi sound' : 'Enable Mochi sound'}
                    aria-pressed={soundPrefs.enabled}
                    className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border border-border text-muted transition-colors duration-300 hover:border-foreground hover:text-foreground"
                  >
                    {soundPrefs.enabled ? (
                      <Volume2 className="h-4 w-4 text-foreground" aria-hidden="true" />
                    ) : (
                      <VolumeX className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMixerOpen((prev) => !prev)}
                    aria-label="Sound settings"
                    aria-expanded={mixerOpen}
                    className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border border-border text-muted transition-colors duration-300 hover:border-foreground hover:text-foreground"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={closePanel}
                    aria-label="Minimize Mochi"
                    className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border border-border text-muted transition-colors duration-300 hover:border-foreground hover:text-foreground"
                  >
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {mixerOpen ? (
                <div className="mt-3 space-y-2.5 border-t border-border pt-3">
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="mochi-ambient-vol"
                      className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted"
                    >
                      Ambient · {Math.round(soundPrefs.ambientVolume * 100)}%
                    </label>
                    <input
                      id="mochi-ambient-vol"
                      type="range"
                      min={0}
                      max={35}
                      value={Math.round(soundPrefs.ambientVolume * 100)}
                      onChange={(e) => handleAmbientVolume(Number(e.target.value) / 100)}
                      className="h-1 w-32 cursor-pointer accent-foreground"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="mochi-sfx-vol"
                      className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted"
                    >
                      Cat sounds · {Math.round(soundPrefs.sfxVolume * 100)}%
                    </label>
                    <input
                      id="mochi-sfx-vol"
                      type="range"
                      min={0}
                      max={100}
                      value={Math.round(soundPrefs.sfxVolume * 100)}
                      onChange={(e) => handleSfxVolume(Number(e.target.value) / 100)}
                      className="h-1 w-32 cursor-pointer accent-foreground"
                    />
                  </div>
                </div>
              ) : null}
            </div>

            <div
              ref={logRef}
              role="log"
              aria-live="polite"
              aria-relevant="additions"
              className="min-h-[110px] flex-1 space-y-4 overflow-y-auto p-4"
            >
              {messages.map((message) => (
                <div key={message.id} className="space-y-2">
                  <div
                    className={`flex items-end gap-2 ${
                      message.role === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {message.role === 'bot' ? (
                      <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-border bg-muted-surface">
                        <MochiAvatar className="h-5 w-5" />
                      </span>
                    ) : null}
                    <p
                      className={`max-w-[84%] rounded-[16px] px-3.5 py-2.5 text-[13px] leading-relaxed ${
                        message.role === 'user'
                          ? 'rounded-br-[5px] bg-foreground text-white'
                          : 'rounded-bl-[5px] border border-border bg-muted-surface text-foreground'
                      }`}
                    >
                      {message.text}
                    </p>
                  </div>

                  {message.actions ? (
                    <div
                      className={`flex flex-wrap gap-2 ${
                        message.role === 'user' ? 'justify-end' : 'pl-8'
                      }`}
                    >
                      {message.actions.map((action) => (
                        <ChatAction key={`${message.id}-${action.label}`} action={action} />
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}

              {thinking ? (
                <div className="flex items-center gap-2 pl-8">
                  <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-border bg-muted-surface">
                    <MochiAvatar className="h-5 w-5" animated={!reduceMotion} />
                  </span>
                  <p className="label animate-pulse motion-reduce:animate-none">
                    Mochi is thinking…
                  </p>
                </div>
              ) : null}
            </div>

            <div className="shrink-0 border-t border-border p-3.5 sm:p-4">
              <div className="flex gap-2 overflow-x-auto pb-2.5 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden">
                {MOCHI_SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    disabled={thinking}
                    onClick={() => sendMessage(suggestion)}
                    className="min-h-10 shrink-0 rounded-full border border-border px-2.5 py-1 font-mono text-[10px] tracking-[0.03em] text-muted transition-colors duration-300 hover:border-foreground hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="flex items-end gap-2">
                <label htmlFor="mochi-input" className="sr-only">
                  Ask Mochi about Akash
                </label>
                <input
                  ref={inputRef}
                  id="mochi-input"
                  name="mochi-message"
                  type="text"
                  autoComplete="off"
                  maxLength={280}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ask Mochi about Akash…"
                  className="h-11 min-w-0 flex-1 border-0 border-b border-border bg-transparent px-0 text-sm outline-none transition-colors duration-300 placeholder:text-muted focus:border-foreground"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || thinking}
                  aria-label="Send message to Mochi"
                  className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full bg-foreground text-white transition-transform duration-300 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
                >
                  <ArrowUp className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
