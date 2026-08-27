/**
 * storage.js
 * Local and aggregate state management for interactive reader choices.
 */

(function (window) {
  'use strict';

  const STORAGE_PREFIX = 'judgment_is_not:';

  // Seed default aggregates if nothing in localStorage
  const DEFAULT_AGGREGATES = {
    'readers:c2': { picks: [48, 52, 45], total: 145 },
    'readers:c5': { q1: { advance: 112, pass: 28 }, q2: { yes: 31, notyet: 84, no: 25 }, total: 140 },
    'readers:c6': { correct: 18, partial: 72, none: 45, total: 135 },
    'meta:industries': { count: 320, distinct: 85 }
  };

  function getLocal(key, fallback = null) {
    try {
      const val = localStorage.getItem(STORAGE_PREFIX + key);
      return val ? JSON.parse(val) : fallback;
    } catch (e) {
      console.warn('Storage read failed:', e);
      return fallback;
    }
  }

  function setLocal(key, value) {
    try {
      localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
    } catch (e) {
      console.warn('Storage write failed:', e);
    }
  }

  function getAggregate(key) {
    const local = getLocal(key);
    if (local && local.total >= 20) {
      return local;
    }
    return DEFAULT_AGGREGATES[key] || { total: 0 };
  }

  function recordC2Pick(pickIndex) {
    const current = getAggregate('readers:c2');
    if (!current.picks) current.picks = [0, 0, 0];
    current.picks[pickIndex] = (current.picks[pickIndex] || 0) + 1;
    current.total = (current.total || 0) + 1;
    setLocal('readers:c2', current);
    return Math.round((current.picks[pickIndex] / current.total) * 100);
  }

  function recordC5Q1(answer) {
    const current = getAggregate('readers:c5');
    if (!current.q1) current.q1 = { advance: 0, pass: 0 };
    current.q1[answer] = (current.q1[answer] || 0) + 1;
    current.total = (current.total || 0) + 1;
    setLocal('readers:c5', current);
    const pct = Math.round((current.q1[answer] / (current.q1.advance + current.q1.pass)) * 100);
    return pct;
  }

  function recordC5Q2(answer) {
    const current = getAggregate('readers:c5');
    if (!current.q2) current.q2 = { yes: 0, notyet: 0, no: 0 };
    current.q2[answer] = (current.q2[answer] || 0) + 1;
    setLocal('readers:c5', current);
  }

  window.AppStorage = {
    getLocal,
    setLocal,
    getAggregate,
    recordC2Pick,
    recordC5Q1,
    recordC5Q2
  };
})(window);
