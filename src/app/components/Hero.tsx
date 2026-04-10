// import { ArrowRight, Code, Zap, Shield } from 'lucide-react';
// var logo = "src/assets/Vortex Web Solutions logo design.png";

// import { useEffect, useState } from "react";

// export function Hero() {

//   const [showIntro, setShowIntro] = useState(true);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setShowIntro(false);
//     }, 3500);

//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <>
//       {/* Intro Animation Section - Only show on first visit */}
//       {showIntro && (
//         <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0B1D3A]">
//           <svg
//             width="400"
//             height="400"
//             viewBox="0 0 200 200"
//             className="animate-fade-in"
//           >
//             {/* Outer Circle */}
//             <circle
//               cx="100"
//               cy="100"
//               r="80"
//               stroke="#F5F7FA"
//               strokeWidth="2"
//               fill="none"
//               className="draw"
//             />

//             {/* Square */}
//             <rect
//               x="50"
//               y="50"
//               width="100"
//               height="100"
//               stroke="#6C4BFF"
//               strokeWidth="2"
//               fill="none"
//               className="draw delay-1"
//             />

//             {/* Diagonal Lines */}
//             <line
//               x1="50"
//               y1="50"
//               x2="150"
//               y2="150"
//               stroke="#FF4D2D"
//               strokeWidth="2"
//               className="draw delay-2"
//             />
//             <line
//               x1="150"
//               y1="50"
//               x2="50"
//               y2="150"
//               stroke="#FF7A3D"
//               strokeWidth="2"
//               className="draw delay-3"
//             />

//             {/* V Text */}
//             <text
//               x="100"
//               y="115"
//               textAnchor="middle"
//               fontSize="48"
//               fill="#F5F7FA"
//               className="fade delay-4"
//             >
//               V
//             </text>
//           </svg>
//         </div>
//       )}

//       {/* Full Screen Logo Section - Always visible */}
//       <section className="h-screen w-full relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800">
//         {/* Overlay for better text visibility */}

//         <div className="relative z-10 flex items-center justify-center h-full">
//           <h1 className="text-white text-5xl font-bold">
//             Vortex Web Solutions
//           </h1>
//         </div>

//         <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40"></div>

//         {/* Bottom Text */}
//         <div className="absolute bottom-12 left-0 right-0 z-10 px-4">
//           <p className="text-white text-2xl lg:text-4xl text-center font-light drop-shadow-lg">
//             Transforming Ideas into Digital Reality
//           </p>
//         </div>
//       </section>

//       {/* Content Section */}
//       <section id="home" className="py-20 px-4 lg:px-8 bg-gradient-to-br from-lightblue via-lightgray to-[#FF4D2D]">
//         <div className="container mx-auto">
//           <div className="grid lg:grid-cols-2 gap-12 items-center">
//             {/* Left Column - Content */}
//             <div className="space-y-8">
//               <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm">
//                 Welcome to Vortex Web Solutions
//               </div>

//               <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
//                 Transforming Ideas into{' '}
//                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
//                   Digital Reality
//                 </span>
//               </h1>

//               <p className="text-xl text-gray-600 leading-relaxed">
//                 We craft innovative software solutions that drive business growth.
//                 From web applications to mobile apps, we deliver excellence in every project.
//               </p>

//               {/* Features */}
//               <div className="flex flex-wrap gap-6">
//                 <div className="flex items-center gap-2">
//                   <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
//                     <Code className="w-5 h-5 text-blue-600" />
//                   </div>
//                   <span className="text-gray-700">Clean Code</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
//                     <Zap className="w-5 h-5 text-purple-600" />
//                   </div>
//                   <span className="text-gray-700">Fast Delivery</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
//                     <Shield className="w-5 h-5 text-green-600" />
//                   </div>
//                   <span className="text-gray-700">Secure Solutions</span>
//                 </div>
//               </div>

//               {/* Stats */}
//               <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
//                 <div>
//                   <div className="text-3xl font-bold text-gray-900">5+</div>
//                   <div className="text-gray-600 text-sm">Projects Delivered</div>
//                 </div>
//                 <div>
//                   <div className="text-3xl font-bold text-gray-900">5+</div>
//                   <div className="text-gray-600 text-sm">Happy Clients</div>
//                 </div>
//                 <div>
//                   <div className="text-3xl font-bold text-gray-900">8+</div>
//                   <div className="text-gray-600 text-sm">Years Experience</div>
//                 </div>
//               </div>
//             </div>

//             {/* Right Column - Image */}
//             <div className="relative">
//               <div className="relative rounded-2xl overflow-hidden shadow-2xl">
//                 <img
//                   src="https://images.unsplash.com/photo-1759884247387-a5d791ffb2bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwdGVhbSUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzc0MjEzNjUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
//                   alt="Software Development Team"
//                   className="w-full h-auto"
//                 />
//                 {/* Floating Card */}
//                 <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-xl">
//                   <div className="flex items-center gap-4">
//                     <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
//                       <Shield className="w-6 h-6 text-white" />
//                     </div>
//                     <div>
//                       <div className="font-semibold text-gray-900">100% Success Rate</div>
//                       <div className="text-sm text-gray-600">On-time project delivery</div>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Decorative Elements */}
//               <div className="absolute -top-4 -right-4 w-24 h-24 bg-purple-200 rounded-full blur-3xl opacity-50"></div>
//               <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-200 rounded-full blur-3xl opacity-50"></div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

import { Code, Zap, Shield } from 'lucide-react';
import { useEffect, useRef, useState } from "react";

var logo = "src/assets/Vortex Web Solutions logo design.png";

// ── Particle network canvas ──────────────────────────────────────────────────
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const COUNT = 72;
    const MAX_DIST = 160;

    const particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 1.2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * 0.35;
            // Alternate line colour between fire and purple based on index
            const lineColor = (i + j) % 3 === 0
              ? `rgba(232,66,26,${alpha})`
              : (i + j) % 3 === 1
                ? `rgba(245,166,35,${alpha * 0.7})`
                : `rgba(155,89,182,${alpha})`;
            ctx.beginPath();
            ctx.strokeStyle = lineColor;
            ctx.lineWidth = 0.6;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      particles.forEach((p, i) => {
        const nodeColor = i % 3 === 0
          ? 'rgba(232,66,26,0.85)'
          : i % 3 === 1
            ? 'rgba(245,166,35,0.7)'
            : 'rgba(155,89,182,0.85)';

        // Soft glow ring
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        grd.addColorStop(0, nodeColor);
        grd.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        // Solid dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        // Move
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute', inset: 0,
        width: '100%', height: '100%',
        opacity: 0.55,
        pointerEvents: 'none',
      }}
    />
  );
}

// ── Typing headline ──────────────────────────────────────────────────────────
function TypingText({ words }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    let timeout;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setWordIndex((wordIndex + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, wordIndex, words]);

  return (
    <span style={{
      background: 'linear-gradient(to right, #E8421A, #F5A623)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    }}>
      {displayed}
      <span style={{
        WebkitTextFillColor: '#F5A623',
        animation: 'blink 1s step-end infinite',
        marginLeft: 2,
      }}>|</span>
    </span>
  );
}

// ── Main component ───────────────────────────────────────────────────────────
export function Hero() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <style>{`
        @keyframes loading {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(250%); }
        }
        @keyframes logo-spin {
          0%   { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes logo-glow {
          0%, 100% {
            filter: drop-shadow(0 0 10px rgba(232,66,26,0.6))
                    drop-shadow(0 0 25px rgba(155,89,182,0.4));
          }
          50% {
            filter: drop-shadow(0 0 25px rgba(232,66,26,0.9))
                    drop-shadow(0 0 50px rgba(245,166,35,0.5))
                    drop-shadow(0 0 70px rgba(155,89,182,0.4));
          }
        }
        @keyframes fade-in-up {
          0%   { opacity: 0; transform: translateY(24px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          0%   { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes pulse-soft {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.7; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
        @keyframes float-up {
          0%   { opacity: 0; transform: translateY(0px); }
          10%  { opacity: 1; }
          90%  { opacity: 0.6; }
          100% { opacity: 0; transform: translateY(-120px); }
        }
        .logo-blend-spin {
          mix-blend-mode: screen;
          animation: logo-spin 12s linear infinite, logo-glow 3s ease-in-out infinite;
        }
        .animate-fade-in     { animation: fade-in 0.8s ease-out forwards; }
        .animate-fade-in-up  { animation: fade-in-up 0.9s ease-out forwards; }
        .animate-pulse-soft  { animation: pulse-soft 3s ease-in-out infinite; }
        .fire-gradient-text  {
          background: linear-gradient(to right, #E8421A, #F5A623);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .fire-btn {
          background: linear-gradient(to right, #E8421A, #F5A623);
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .fire-btn:hover { opacity: 0.88; transform: translateY(-2px); }

        .stat-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(232,66,26,0.18);
          border-radius: 14px;
          padding: 20px 16px;
          transition: border-color 0.3s ease, background 0.3s ease;
        }
        .stat-card:hover {
          background: rgba(232,66,26,0.07);
          border-color: rgba(232,66,26,0.4);
        }

        .pill {
          display: flex; align-items: center; gap: 10px;
          padding: 10px 18px;
          border-radius: 999px;
          background: rgba(11,29,58,0.55);
          backdrop-filter: blur(8px);
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .pill:hover { background: rgba(232,66,26,0.1); transform: translateY(-1px); }

        /* Floating code keywords */
        .float-word {
          position: absolute;
          font-size: 11px;
          font-family: monospace;
          pointer-events: none;
          white-space: nowrap;
          animation: float-up 8s ease-in-out infinite;
          opacity: 0;
        }
      `}</style>

      {/* ── INTRO SCREEN ──────────────────────────────────────────────── */}
      {showIntro && (
        <div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #0B1D3A 0%, #1E0A3C 60%, #2C0A0A 100%)' }}
        >
          <div style={{
            position: 'absolute', top: '10%', left: '15%',
            width: 300, height: 300,
            background: 'radial-gradient(circle, rgba(232,66,26,0.15) 0%, transparent 70%)',
            borderRadius: '50%'
          }} />
          <div style={{
            position: 'absolute', bottom: '10%', right: '15%',
            width: 350, height: 350,
            background: 'radial-gradient(circle, rgba(155,89,182,0.15) 0%, transparent 70%)',
            borderRadius: '50%'
          }} />

          <img
            src={logo}
            alt="Vortex Web Solutions"
            className="w-40 h-40 object-contain logo-blend-spin"
          />

          <div className="mt-6 w-40 h-[2px] overflow-hidden rounded"
            style={{ background: 'rgba(255,255,255,0.1)' }}>
            <div className="h-full w-1/2" style={{
              background: 'linear-gradient(to right, #E8421A, #F5A623, #9B59B6)',
              animation: 'loading 1.5s linear infinite'
            }} />
          </div>

          <p style={{ color: '#D0C8E0', letterSpacing: '0.2em' }} className="text-sm mt-4">
            Loading...
          </p>
        </div>
      )}

      {/* ── HERO SECTION ──────────────────────────────────────────────── */}
      <section
        className="h-screen w-full relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0B1D3A 0%, #1E0A3C 55%, #2C0A0A 100%)' }}
      >

        {/* Particle network — lives behind everything */}
        <ParticleCanvas />

        {/* Ambient glows */}
        <div style={{
          position: 'absolute', top: -120, left: -120, width: 420, height: 420,
          background: 'radial-gradient(circle, rgba(155,89,182,0.18) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute', bottom: -120, right: -120, width: 460, height: 460,
          background: 'radial-gradient(circle, rgba(232,66,26,0.15) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none'
        }} />

        {/* Floating tech keywords */}
        {[
          { word: 'const api = fetch()', left: '8%', delay: '0s', color: 'rgba(232,66,26,0.5)' },
          { word: '<Component />', left: '18%', delay: '1.8s', color: 'rgba(245,166,35,0.45)' },
          { word: 'npm run build', left: '72%', delay: '3.2s', color: 'rgba(155,89,182,0.5)' },
          { word: 'git push origin', left: '82%', delay: '0.9s', color: 'rgba(232,66,26,0.4)' },
          { word: 'SELECT * FROM', left: '55%', delay: '5s', color: 'rgba(245,166,35,0.4)' },
          { word: 'deploy --prod', left: '33%', delay: '2.5s', color: 'rgba(155,89,182,0.45)' },
          { word: 'async / await', left: '63%', delay: '4s', color: 'rgba(232,66,26,0.45)' },
          { word: 'SSL / TLS', left: '44%', delay: '6.5s', color: 'rgba(245,166,35,0.4)' },
        ].map(({ word, left, delay, color }, i) => (
          <span
            key={i}
            className="float-word"
            style={{
              left,
              bottom: `${10 + (i % 4) * 8}%`,
              color,
              animationDelay: delay,
              animationDuration: `${7 + (i % 3)}s`,
            }}
          >
            {word}
          </span>
        ))}

        {/* Dark vignette overlay */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.08), transparent, rgba(0,0,0,0.35))',
          pointerEvents: 'none'
        }} />

        {/* ── Center content ── */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">

          {/* Logo */}
          {/* <img
            src={logo}
            alt="Vortex Web Solutions"
            className="w-24 mb-8 logo-blend-spin animate-fade-in"
          /> */}

          {/* Badge */}
          {/* <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-6 animate-fade-in"
            style={{
              background: 'rgba(232,66,26,0.1)',
              border: '1px solid rgba(232,66,26,0.3)',
              color: '#F5A623',
              letterSpacing: '0.08em'
            }}
          >
            <span style={{
              width: 6, height: 6, borderRadius: '50%',
              background: '#E8421A',
              display: 'inline-block',
              animation: 'pulse-soft 2s infinite'
            }} />
            Vortex Web Solutions
          </div> */}

          {/* Headline */}
          <h1
            className="font-bold animate-fade-in-up"
            style={{
              color: '#FFFFFF',
              fontSize: 'clamp(2.4rem, 6vw, 4.2rem)',
              lineHeight: 1.15,
              maxWidth: 780,
              textShadow: '0 2px 30px rgba(232,66,26,0.25)',
              marginBottom: '0.5rem',
            }}
          >
            Centre of{' '}
            <TypingText words={['Perfection.', 'Innovation.', 'Excellence.']} />
          </h1>

          {/* Sub-headline */}
          <p
            className="text-lg mt-4 max-w-xl animate-fade-in-up"
            style={{ color: '#D0C8E0', lineHeight: 1.7 }}
          >
            We engineer digital solutions that are precise, powerful, and built to scale —
            turning your vision into reality, pixel by pixel.
          </p>

          {/* CTA buttons */}
          {/* <div className="flex flex-wrap justify-center gap-4 mt-10 animate-fade-in-up">
            <button
              className="fire-btn px-8 py-3 rounded-full font-medium text-white text-sm"
              style={{ boxShadow: '0 4px 24px rgba(232,66,26,0.35)' }}
            >
              Start a Project
            </button>
            <button
              className="px-8 py-3 rounded-full font-medium text-sm"
              style={{
                background: 'transparent',
                border: '1px solid rgba(208,200,224,0.3)',
                color: '#D0C8E0',
                transition: 'border-color 0.2s ease, color 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(232,66,26,0.6)';
                e.currentTarget.style.color = '#F5A623';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(208,200,224,0.3)';
                e.currentTarget.style.color = '#D0C8E0';
              }}
            >
              View Our Work
            </button>
          </div> */}

          {/* Feature pills */}
          <div className="flex flex-wrap justify-center gap-4 mt-10 animate-fade-in-up">

            <div className="pill" style={{ border: '1px solid rgba(232,66,26,0.2)' }}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(232,66,26,0.15)' }}>
                <Code style={{ width: 15, height: 15, color: '#E8421A' }} />
              </div>
              <span style={{ color: '#D0C8E0', fontSize: 14 }}>Clean Code</span>
            </div>

            <div className="pill" style={{ border: '1px solid rgba(245,166,35,0.2)' }}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(245,166,35,0.15)' }}>
                <Zap style={{ width: 15, height: 15, color: '#F5A623' }} />
              </div>
              <span style={{ color: '#D0C8E0', fontSize: 14 }}>Fast Delivery</span>
            </div>

            <div className="pill" style={{ border: '1px solid rgba(155,89,182,0.2)' }}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(155,89,182,0.15)' }}>
                <Shield style={{ width: 15, height: 15, color: '#9B59B6' }} />
              </div>
              <span style={{ color: '#D0C8E0', fontSize: 14 }}>Secure Solutions</span>
            </div>

          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-0 right-0 z-10 flex flex-col items-center gap-2 animate-pulse-soft">
          <span style={{ color: 'rgba(208,200,224,0.5)', fontSize: 11, letterSpacing: '0.15em' }}>
            SCROLL
          </span>
          <div style={{
            width: 1, height: 36,
            background: 'linear-gradient(to bottom, rgba(232,66,26,0.6), transparent)'
          }} />
        </div>

      </section>

      {/* ── CONTENT SECTION ───────────────────────────────────────────── */}
      <section
        id="home"
        className="py-20 px-4 lg:px-8"
        style={{ background: 'linear-gradient(135deg, #0B1D3A 0%, #1E0A3C 50%, #2C0A0A 100%)' }}
      >
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* LEFT */}
            <div className="space-y-8">

              <div
                className="inline-block px-4 py-2 rounded-full text-sm font-medium"
                style={{
                  background: 'rgba(232,66,26,0.12)',
                  border: '1px solid rgba(232,66,26,0.3)',
                  color: '#F5A623'
                }}
              >
                Welcome to Vortex Web Solutions
              </div>

              <h2 className="text-5xl lg:text-6xl font-bold leading-tight" style={{ color: '#FFFFFF' }}>
                Transforming Ideas into{' '}
                <span className="fire-gradient-text">Digital Reality</span>
              </h2>

              <p className="text-xl leading-relaxed" style={{ color: '#D0C8E0' }}>
                We craft innovative software solutions that drive business growth.
                From web applications to mobile apps, we deliver excellence in every project.
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: 'rgba(232,66,26,0.15)', border: '1px solid rgba(232,66,26,0.25)' }}>
                    <Code style={{ width: 18, height: 18, color: '#E8421A' }} />
                  </div>
                  <span style={{ color: '#D0C8E0' }}>Clean Code</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: 'rgba(245,166,35,0.15)', border: '1px solid rgba(245,166,35,0.25)' }}>
                    <Zap style={{ width: 18, height: 18, color: '#F5A623' }} />
                  </div>
                  <span style={{ color: '#D0C8E0' }}>Fast Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: 'rgba(155,89,182,0.15)', border: '1px solid rgba(155,89,182,0.25)' }}>
                    <Shield style={{ width: 18, height: 18, color: '#9B59B6' }} />
                  </div>
                  <span style={{ color: '#D0C8E0' }}>Secure Solutions</span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8"
                style={{ borderTop: '1px solid rgba(208,200,224,0.1)' }}>
                <div className="stat-card text-center">
                  <div className="text-3xl font-bold fire-gradient-text">5+</div>
                  <div className="text-xs mt-1" style={{ color: '#D0C8E0' }}>Projects Delivered</div>
                </div>
                <div className="stat-card text-center">
                  <div className="text-3xl font-bold fire-gradient-text">5+</div>
                  <div className="text-xs mt-1" style={{ color: '#D0C8E0' }}>Happy Clients</div>
                </div>
                <div className="stat-card text-center">
                  <div className="text-3xl font-bold fire-gradient-text">8+</div>
                  <div className="text-xs mt-1" style={{ color: '#D0C8E0' }}>Years Experience</div>
                </div>
              </div>

            </div>

            {/* RIGHT */}
            {/* <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl"
                style={{ border: '1px solid rgba(232,66,26,0.2)' }}>

                <img
                  src="https://images.unsplash.com/photo-1759884247387-a5d791ffb2bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwdGVhbSUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzc0MjEzNjUxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Software Development Team"
                  className="w-full h-auto"
                  style={{ opacity: 0.85 }}
                />

                <div className="absolute inset-0" style={{
                  background: 'linear-gradient(to top, rgba(11,29,58,0.75) 0%, transparent 60%)'
                }} />

                <div className="absolute bottom-8 left-8 right-8 p-6 rounded-xl"
                  style={{
                    background: 'rgba(11,29,58,0.85)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(232,66,26,0.3)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.4)'
                  }}>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center fire-btn">
                      <Shield style={{ width: 22, height: 22, color: '#FFFFFF' }} />
                    </div>
                    <div>
                      <div className="font-semibold" style={{ color: '#FFFFFF' }}>100% Success Rate</div>
                      <div className="text-sm" style={{ color: '#D0C8E0' }}>On-time project delivery</div>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{
                position: 'absolute', top: -16, right: -16, width: 100, height: 100,
                background: 'radial-gradient(circle, rgba(155,89,182,0.4) 0%, transparent 70%)',
                borderRadius: '50%'
              }} />
              <div style={{
                position: 'absolute', bottom: -16, left: -16, width: 130, height: 130,
                background: 'radial-gradient(circle, rgba(232,66,26,0.3) 0%, transparent 70%)',
                borderRadius: '50%'
              }} />
            </div> */}

          </div>
        </div>
      </section>
    </>
  );
}