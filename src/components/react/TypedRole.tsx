import { useEffect, useState } from 'react';

const ROLES = [
  'Junior Web Developer',
  'Machine Learning Enthusiast',
  'IT Automation Engineer',
];

export default function TypedRole() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[index];
    const speed = deleting ? 40 : 75;

    const t = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) {
          setTimeout(() => setDeleting(true), 1400);
        }
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === '') {
          setDeleting(false);
          setIndex((i) => (i + 1) % ROLES.length);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, index]);

  return (
    <span className="inline-flex items-baseline">
      <span className="gradient-text font-semibold">{text}</span>
      <span
        className="ml-1 inline-block w-[3px] h-[1.1em] translate-y-[3px] bg-accent-cyan"
        style={{ animation: 'blink 1s steps(2) infinite' }}
      />
      <style>{`@keyframes blink { 50% { opacity: 0; } }`}</style>
    </span>
  );
}
