import { useEffect, useState } from 'react';
import { AccessibilityInfo, Text } from 'react-native';
import type { StyleProp, TextStyle } from 'react-native';

interface EncryptedTextProps {
  text: string;
  style?: StyleProp<TextStyle>;
  revealDelayMs?: number;
  flipDelayMs?: number;
}

const CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+-=?';

function randomCharacter() {
  return CHARSET[Math.floor(Math.random() * CHARSET.length)];
}

function scramble(text: string) {
  return Array.from(text, (character) => (character === ' ' ? ' ' : randomCharacter()));
}

export function EncryptedText({
  text,
  style,
  revealDelayMs = 300,
  flipDelayMs = 48,
}: EncryptedTextProps) {
  const [display, setDisplay] = useState(() => scramble(text));

  useEffect(() => {
    const characters = Array.from(text);
    let interval: ReturnType<typeof setInterval> | undefined;
    let cancelled = false;

    const start = async () => {
      let reduceMotion = false;
      try {
        reduceMotion = await AccessibilityInfo.isReduceMotionEnabled();
      } catch {
        // Se a consulta de acessibilidade falhar, mantém a animação curta.
      }

      if (cancelled) return;
      if (reduceMotion) {
        setDisplay(characters);
        return;
      }

      setDisplay(scramble(text));
      const startedAt = Date.now();
      interval = setInterval(() => {
        const revealedCount = Math.min(
          characters.length,
          Math.floor((Date.now() - startedAt) / Math.max(1, revealDelayMs)),
        );
        setDisplay(
          characters.map((character, index) =>
            index < revealedCount || character === ' ' ? character : randomCharacter(),
          ),
        );

        if (revealedCount >= characters.length && interval) {
          clearInterval(interval);
        }
      }, Math.max(16, flipDelayMs));
    };

    void start();
    return () => {
      cancelled = true;
      if (interval) clearInterval(interval);
    };
  }, [text, revealDelayMs, flipDelayMs]);

  return (
    <Text style={style}>
      {display.map((character, index) => (
        <Text key={`${index}-${text[index]}`}>{character}</Text>
      ))}
    </Text>
  );
}
