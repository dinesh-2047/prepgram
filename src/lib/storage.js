"use client";

import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "prepgram_progress_v1";
const PROGRESS_EVENT = "prepgram:progress-updated";

const DEFAULT_STATE = {
  version: 1,
  theme: "light",
  streak: {
    count: 1,
    lastDate: null,
  },
  tiers: {},
};

let cachedRaw = null;
let cachedSnapshot = DEFAULT_STATE;

function getClientSnapshot() {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    if (raw === cachedRaw) return cachedSnapshot;
    const parsed = JSON.parse(raw);
    cachedRaw = raw;
    cachedSnapshot = {
      ...DEFAULT_STATE,
      ...parsed,
      tiers: parsed?.tiers || {},
      streak: parsed?.streak || DEFAULT_STATE.streak,
    };
    return cachedSnapshot;
  } catch {
    return DEFAULT_STATE;
  }
}

function getServerSnapshot() {
  return DEFAULT_STATE;
}

function subscribeProgress(callback) {
  if (typeof window === "undefined") return () => {};
  const onCustom = () => callback();
  const onStorage = (e) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener(PROGRESS_EVENT, onCustom);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(PROGRESS_EVENT, onCustom);
    window.removeEventListener("storage", onStorage);
  };
}

const subscribeHydration = () => () => {};
const getHydratedClient = () => true;
const getHydratedServer = () => false;

function todayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getTierKey(stackId, tierId) {
  return `${stackId}:${tierId}`;
}

function updateStreak(state) {
  const today = todayKey();
  const last = state.streak?.lastDate;
  if (!last) {
    return { count: 1, lastDate: today };
  }
  if (last === today) {
    return state.streak;
  }
  const lastDate = new Date(`${last}T00:00:00`);
  const currDate = new Date(`${today}T00:00:00`);
  const diffDays = Math.round((currDate - lastDate) / (1000 * 60 * 60 * 24));
  if (diffDays === 1) {
    return { count: (state.streak?.count || 0) + 1, lastDate: today };
  }
  return { count: 1, lastDate: today };
}

export function loadProgressState() {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      tiers: parsed?.tiers || {},
      streak: parsed?.streak || DEFAULT_STATE.streak,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveProgressState(nextState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: nextState }));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function getTierProgress(state, stackId, tierId) {
  const key = getTierKey(stackId, tierId);
  return (
    state?.tiers?.[key] || {
      completedIds: [],
      bookmarkedIds: [],
      lastIndex: 0,
      quizHistory: [],
      bestScore: null,
    }
  );
}

export function toggleQuestionCompleted(stackId, tierId, questionId, forceValue) {
  const state = loadProgressState();
  const key = getTierKey(stackId, tierId);
  const tier = getTierProgress(state, stackId, tierId);
  const set = new Set(tier.completedIds || []);
  const shouldAdd = typeof forceValue === "boolean" ? forceValue : !set.has(questionId);
  if (shouldAdd) set.add(questionId);
  else set.delete(questionId);

  const next = {
    ...state,
    streak: updateStreak(state),
    tiers: {
      ...state.tiers,
      [key]: {
        ...tier,
        completedIds: Array.from(set),
      },
    },
  };
  saveProgressState(next);
  return next;
}

export function toggleQuestionBookmarked(stackId, tierId, questionId) {
  const state = loadProgressState();
  const key = getTierKey(stackId, tierId);
  const tier = getTierProgress(state, stackId, tierId);
  const set = new Set(tier.bookmarkedIds || []);
  if (set.has(questionId)) set.delete(questionId);
  else set.add(questionId);

  const next = {
    ...state,
    tiers: {
      ...state.tiers,
      [key]: {
        ...tier,
        bookmarkedIds: Array.from(set),
      },
    },
  };
  saveProgressState(next);
  return next;
}

export function setLastQuestionIndex(stackId, tierId, index) {
  const state = loadProgressState();
  const key = getTierKey(stackId, tierId);
  const tier = getTierProgress(state, stackId, tierId);
  const next = {
    ...state,
    tiers: {
      ...state.tiers,
      [key]: {
        ...tier,
        lastIndex: index,
      },
    },
  };
  saveProgressState(next);
  return next;
}

export function recordQuizAttempt(stackId, tierId, summary) {
  const state = loadProgressState();
  const key = getTierKey(stackId, tierId);
  const tier = getTierProgress(state, stackId, tierId);
  const history = [summary, ...(tier.quizHistory || [])].slice(0, 15);
  const prevBest = typeof tier.bestScore === "number" ? tier.bestScore : 0;
  const bestScore = Math.max(prevBest, summary.percentage || 0);

  const next = {
    ...state,
    streak: updateStreak(state),
    tiers: {
      ...state.tiers,
      [key]: {
        ...tier,
        quizHistory: history,
        bestScore,
      },
    },
  };
  saveProgressState(next);
  return next;
}

export function resetTierProgress(stackId, tierId) {
  const state = loadProgressState();
  const key = getTierKey(stackId, tierId);
  const nextTiers = { ...state.tiers };
  delete nextTiers[key];
  const next = {
    ...state,
    tiers: nextTiers,
  };
  saveProgressState(next);
  return next;
}

export function setStoredTheme(theme) {
  const state = loadProgressState();
  const next = { ...state, theme };
  saveProgressState(next);
  return next;
}

export function usePrepProgress() {
  const state = useSyncExternalStore(
    subscribeProgress,
    getClientSnapshot,
    getServerSnapshot
  );
  const hydrated = useSyncExternalStore(
    subscribeHydration,
    getHydratedClient,
    getHydratedServer
  );

  const getTier = useCallback(
    (stackId, tierId) => getTierProgress(state, stackId, tierId),
    [state]
  );

  return { state, hydrated, getTier };
}

