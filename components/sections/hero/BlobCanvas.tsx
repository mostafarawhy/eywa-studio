import { motion } from "framer-motion";

export default function BlobCanvas() {
  const blobKeyframes = `
    M38,2 C82,-16 168,8 190,52 C216,104 210,162 172,186 C134,212 72,218 32,192 C-12,164 -24,108 -14,62 C-4,18 10,16 38,2Z;
    M32,6 C78,-18 170,4 192,50 C218,102 208,164 168,190 C128,216 64,220 26,192 C-16,162 -26,104 -14,58 C-2,14 4,22 32,6Z;
    M44,0 C90,-18 172,6 194,52 C220,106 212,166 170,190 C128,214 66,220 28,194 C-14,166 -26,108 -14,60 C-2,16 14,14 44,0Z;
    M36,4 C82,-16 170,6 192,52 C218,106 210,164 170,188 C130,214 68,220 28,192 C-14,164 -24,106 -14,60 C-4,16 8,18 36,4Z;
    M38,2 C82,-16 168,8 190,52 C216,104 210,162 172,186 C134,212 72,218 32,192 C-12,164 -24,108 -14,62 C-4,18 10,16 38,2Z
  `;

  const cursorNovaPath = "40,65; 75,40; 125,72; 65,108; 40,65";
  const cursorClientPath = "135,118; 108,152; 52,130; 98,90; 135,118";

  const fadeIn = {
    hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 1.1, ease: [0.25, 0.1, 0.25, 1] } as const,
    },
  };

  return (
    <motion.div
      variants={fadeIn}
      className="relative flex items-center justify-center"
    >
      {/* Floating tags */}
      <span className="absolute -top-1 left-14 z-20 animate-float-1 rounded-full border border-border bg-bg-card px-3 py-1 text-[10px] font-bold text-accent shadow-sm">
        Brand Identity
      </span>
      <span className="absolute right-0 top-16 z-20 animate-float-2 rounded-full border border-border bg-bg-card px-3 py-1 text-[10px] font-bold text-accent shadow-sm">
        Web Design
      </span>
      <span className="absolute bottom-10 right-2 z-20 animate-float-3 rounded-full border border-border bg-bg-card px-3 py-1 text-[10px] font-bold text-accent shadow-sm">
        Motion
      </span>

      {/* Blob */}
      <svg
        viewBox="-28 -20 228 228"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[300px] w-[300px]"
        style={{ overflow: "visible" }}
      >
        <defs>
          <pattern
            id="dotPat"
            patternUnits="userSpaceOnUse"
            width="14"
            height="14"
          >
            <circle cx="7" cy="7" r="0.9" fill="#C4AE88" />
          </pattern>
          <clipPath id="blobClip">
            <path>
              <animate
                attributeName="d"
                dur="9s"
                repeatCount="indefinite"
                calcMode="spline"
                keySplines="0.37 0 0.63 1; 0.37 0 0.63 1; 0.37 0 0.63 1; 0.37 0 0.63 1"
                values={blobKeyframes}
              />
            </path>
          </clipPath>
        </defs>

        {/* White blob surface */}
        <path fill="#FAF7F2" stroke="#D9C8B0" strokeWidth="1.5">
          <animate
            attributeName="d"
            dur="9s"
            repeatCount="indefinite"
            calcMode="spline"
            keySplines="0.37 0 0.63 1; 0.37 0 0.63 1; 0.37 0 0.63 1; 0.37 0 0.63 1"
            values={blobKeyframes}
          />
        </path>

        {/* Dot grid */}
        <rect
          x="-28"
          y="-20"
          width="228"
          height="228"
          fill="url(#dotPat)"
          clipPath="url(#blobClip)"
          opacity="0.9"
        />

        <g clipPath="url(#blobClip)">
          {/* Comment bubble Nova */}
          <rect
            x="10"
            y="18"
            width="80"
            height="38"
            rx="7"
            fill="rgba(191,4,19,0.07)"
            stroke="rgba(191,4,19,0.35)"
            strokeWidth="1.2"
          />
          <path
            d="M20,56 L15,68 L34,56Z"
            fill="rgba(191,4,19,0.07)"
            stroke="rgba(191,4,19,0.35)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <rect
            x="18"
            y="26"
            width="46"
            height="5"
            rx="2.5"
            fill="rgba(191,4,19,0.32)"
          />
          <rect
            x="18"
            y="35"
            width="64"
            height="5"
            rx="2.5"
            fill="rgba(191,4,19,0.18)"
          />
          <rect
            x="18"
            y="44"
            width="38"
            height="5"
            rx="2.5"
            fill="rgba(191,4,19,0.18)"
          />

          {/*  Comment bubble Client */}
          <rect
            x="106"
            y="40"
            width="76"
            height="34"
            rx="7"
            fill="rgba(64,58,46,0.08)"
            stroke="rgba(64,58,46,0.35)"
            strokeWidth="1.2"
          />
          <path
            d="M170,74 L178,84 L158,74Z"
            fill="rgba(64,58,46,0.08)"
            stroke="rgba(64,58,46,0.35)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <rect
            x="113"
            y="48"
            width="40"
            height="5"
            rx="2.5"
            fill="rgba(64,58,46,0.38)"
          />
          <rect
            x="113"
            y="57"
            width="60"
            height="5"
            rx="2.5"
            fill="rgba(64,58,46,0.22)"
          />
          <rect
            x="113"
            y="66"
            width="30"
            height="5"
            rx="2.5"
            fill="rgba(64,58,46,0.22)"
          />

          {/*  Task checklist  */}
          <rect
            x="8"
            y="94"
            width="90"
            height="88"
            rx="7"
            fill="rgba(191,4,19,0.03)"
            stroke="rgba(191,4,19,0.2)"
            strokeWidth="1.2"
          />
          <text
            x="18"
            y="110"
            fontSize="6.5"
            fontWeight="700"
            fill="rgba(191,4,19,0.5)"
            fontFamily="system-ui"
            letterSpacing="0.1em"
          >
            PROJECT TASKS
          </text>

          <circle
            cx="22"
            cy="122"
            r="6"
            fill="rgba(191,4,19,0.12)"
            stroke="#BF0413"
            strokeWidth="1.2"
          />
          <path
            d="M18.5,122 L21.5,125 L26.5,118.5"
            fill="none"
            stroke="#BF0413"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="34"
            y="119"
            width="52"
            height="5"
            rx="2.5"
            fill="rgba(26,22,18,0.22)"
          />

          <circle
            cx="22"
            cy="138"
            r="6"
            fill="rgba(191,4,19,0.12)"
            stroke="#BF0413"
            strokeWidth="1.2"
          />
          <path
            d="M18.5,138 L21.5,141 L26.5,134.5"
            fill="none"
            stroke="#BF0413"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="34"
            y="135"
            width="60"
            height="5"
            rx="2.5"
            fill="rgba(26,22,18,0.22)"
          />

          <circle
            cx="22"
            cy="154"
            r="6"
            fill="none"
            stroke="rgba(26,22,18,0.22)"
            strokeWidth="1.2"
          />
          <rect
            x="34"
            y="151"
            width="44"
            height="5"
            rx="2.5"
            fill="rgba(26,22,18,0.1)"
          />

          <circle
            cx="22"
            cy="170"
            r="6"
            fill="none"
            stroke="rgba(26,22,18,0.22)"
            strokeWidth="1.2"
          />
          <rect
            x="34"
            y="167"
            width="54"
            height="5"
            rx="2.5"
            fill="rgba(26,22,18,0.1)"
          />

          {/*  Approval stamp  */}
          <circle
            cx="152"
            cy="148"
            r="34"
            fill="rgba(191,4,19,0.03)"
            stroke="#BF0413"
            strokeWidth="2"
            strokeDasharray="5 3.5"
            opacity="0.4"
          />
          <circle
            cx="152"
            cy="148"
            r="26"
            fill="none"
            stroke="#BF0413"
            strokeWidth="1"
            opacity="0.2"
          />
          <text
            x="152"
            y="143"
            textAnchor="middle"
            fontSize="8"
            fontWeight="900"
            fill="#BF0413"
            fontFamily="system-ui"
            letterSpacing="0.08em"
            opacity="0.7"
          >
            APPROVED
          </text>
          <path
            d="M140,150 L148,158 L166,140"
            fill="none"
            stroke="#BF0413"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.7"
          >
            <animate
              attributeName="opacity"
              values="0.7;1;0.7"
              dur="2.5s"
              repeatCount="indefinite"
            />
          </path>

          {/*  cursor  */}
          <g>
            <animateTransform
              attributeName="transform"
              type="translate"
              dur="6s"
              repeatCount="indefinite"
              calcMode="spline"
              keySplines="0.4 0 0.2 1; 0.4 0 0.2 1; 0.4 0 0.2 1; 0.4 0 0.2 1"
              values={cursorNovaPath}
            />
            <path
              d="M0,0 L10,5 L6,6 L5,10 Z"
              fill="#BF0413"
              stroke="white"
              strokeWidth="0.8"
            />
            <rect x="7" y="11" width="28" height="11" rx="3" fill="#BF0413" />
            <text
              x="21"
              y="20"
              textAnchor="middle"
              fontSize="6"
              fontWeight="700"
              fill="white"
              fontFamily="system-ui"
            >
              Nova
            </text>
          </g>

          {/*  cursor 2  */}
          <g>
            <animateTransform
              attributeName="transform"
              type="translate"
              dur="7s"
              repeatCount="indefinite"
              calcMode="spline"
              keySplines="0.4 0 0.2 1; 0.4 0 0.2 1; 0.4 0 0.2 1; 0.4 0 0.2 1"
              values={cursorClientPath}
            />
            <path
              d="M0,0 L10,5 L6,6 L5,10 Z"
              fill="#403A2E"
              stroke="white"
              strokeWidth="0.8"
            />
            <rect x="7" y="11" width="28" height="11" rx="3" fill="#403A2E" />
            <text
              x="21"
              y="20"
              textAnchor="middle"
              fontSize="6"
              fontWeight="700"
              fill="white"
              fontFamily="system-ui"
            >
              Client
            </text>
          </g>
        </g>
      </svg>
    </motion.div>
  );
}
