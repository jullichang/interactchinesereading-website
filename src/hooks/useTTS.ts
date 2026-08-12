import { useState, useEffect, useCallback, useRef } from 'react';
import { ttsService, SpeakOptions } from '../services/tts';

export function useTTS() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speechRate, setSpeechRate] = useState<number>(0.85);
  const [activeWordIndex, setActiveWordIndex] = useState<number | null>(null);
  const activeUtteranceRef = useRef<number>(0);

  const stop = useCallback(() => {
    ttsService.stop();
    setIsPlaying(false);
    setActiveWordIndex(null);
  }, []);

  const speakText = useCallback(
    (text: string, options?: Partial<SpeakOptions>) => {
      stop();
      setIsPlaying(true);

      const utteranceId = ++activeUtteranceRef.current;

      ttsService.speak(text, {
        rate: options?.rate ?? speechRate,
        pitch: options?.pitch ?? 1.0,
        onStart: () => {
          if (activeUtteranceRef.current === utteranceId) {
            setIsPlaying(true);
          }
          options?.onStart?.();
        },
        onBoundary: (charIndex) => {
          if (activeUtteranceRef.current === utteranceId) {
            options?.onBoundary?.(charIndex);
          }
        },
        onEnd: () => {
          if (activeUtteranceRef.current === utteranceId) {
            setIsPlaying(false);
            setActiveWordIndex(null);
          }
          options?.onEnd?.();
        },
        onError: (err) => {
          if (activeUtteranceRef.current === utteranceId) {
            setIsPlaying(false);
            setActiveWordIndex(null);
          }
          options?.onError?.(err);
        },
      });
    },
    [speechRate, stop]
  );

  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  return {
    isPlaying,
    speechRate,
    setSpeechRate,
    activeWordIndex,
    setActiveWordIndex,
    speakText,
    stop,
  };
}
