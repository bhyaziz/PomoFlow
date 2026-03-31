import { useState, useEffect, useRef, useCallback } from 'react';

export function useTimer(initialMinutes = 25) {
  const [duration, setDuration] = useState(initialMinutes * 60);
  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useState('work');
  const intervalRef = useRef(null);
  const startTimeRef = useRef(null);
  const onCompleteRef = useRef(null);

  const PHASES = {
    work: { label: 'Focus', color: '#408A71' },
    short: { label: 'Short Break', color: '#285A48' },
    long: { label: 'Long Break', color: '#091413' },
  };

  const tick = useCallback(() => {
    setTimeLeft(prev => {
      if (prev <= 1) {
        setIsRunning(false);
        clearInterval(intervalRef.current);
        if (onCompleteRef.current) onCompleteRef.current();
        return 0;
      }
      return prev - 1;
    });
  }, []);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(tick, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, tick]);

  const start = (cb) => {
    if (timeLeft === 0) return;
    startTimeRef.current = new Date();
    onCompleteRef.current = cb;
    setIsRunning(true);
  };

  const pause = () => setIsRunning(false);

  const reset = () => {
    setIsRunning(false);
    setTimeLeft(duration);
  };

  const setPhaseAndReset = (p, mins) => {
    setIsRunning(false);
    setPhase(p);
    const secs = mins * 60;
    setDuration(secs);
    setTimeLeft(secs);
  };

  const updateDuration = (mins) => {
    const secs = mins * 60;
    setDuration(secs);
    setTimeLeft(secs);
    setIsRunning(false);
  };

  const progress = duration > 0 ? (duration - timeLeft) / duration : 0;
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const display = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return {
    timeLeft, isRunning, phase, phases: PHASES,
    progress, display, duration,
    start, pause, reset, setPhaseAndReset, updateDuration,
    startTime: startTimeRef.current,
  };
}
