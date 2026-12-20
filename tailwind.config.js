/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: { extend: {
    fontFamily: {
      display: ['"Albert Sans"','Manrope','system-ui','sans-serif'],
      body: ['Manrope','system-ui','sans-serif'],
      serif: ['"Instrument Serif"','Georgia','serif'],
      kicker: ['"IBM Plex Mono"','ui-monospace','monospace'],
      mono: ['"IBM Plex Mono"','ui-monospace','monospace'],
      inter: ['Manrope','system-ui','sans-serif'],
      orbitron: ['"Albert Sans"','Manrope','sans-serif'],
    },
    colors: {
      paper:'#f7f7f5', ink:'#111111', signal:'#ff6a13',
      background:'rgb(var(--background))', foreground:'rgb(var(--foreground))',
      card:'rgb(var(--card))', 'card-foreground':'rgb(var(--card-foreground))',
      primary:'rgb(var(--primary))', 'primary-foreground':'rgb(var(--primary-foreground))',
      secondary:'rgb(var(--secondary))', 'secondary-foreground':'rgb(var(--secondary-foreground))',
      accent:'rgb(var(--accent))', 'accent-foreground':'rgb(var(--accent-foreground))',
      muted:'rgb(var(--muted))', 'muted-foreground':'rgb(var(--muted-foreground))',
      border:'rgb(var(--border))', success:'rgb(var(--success))', warning:'rgb(var(--warning))', error:'rgb(var(--error))',
    },
    animation: { marquee:'marquee 30s linear infinite', blink:'blink 1s step-end infinite', 'fade-in':'fadeIn .5s ease-in-out', 'slide-in':'slideIn .5s ease-out', 'pulse-slow':'pulse 3s cubic-bezier(.4,0,.6,1) infinite' },
    keyframes: {
      marquee:{from:{transform:'translateX(0)'},to:{transform:'translateX(-50%)'}},
      blink:{'0%,100%':{opacity:'1'},'50%':{opacity:'0'}},
      fadeIn:{'0%':{opacity:'0'},'100%':{opacity:'1'}},
      slideIn:{'0%':{transform:'translateY(24px)',opacity:'0'},'100%':{transform:'translateY(0)',opacity:'1'}},
    },
  }},
  plugins: [],
};
