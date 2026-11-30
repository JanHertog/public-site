import type { ReactNode } from "react";

export type IngredientId =
  | "paprika"
  | "groene-olijven"
  | "extra-kaas"
  | "cherrytomaatjes"
  | "salami"
  | "rode-ui"
  | "groene-pesto"
  | "champignons"
  | "parma-ham"
  | "bbq-saus"
  | "kipfilet";

export interface IngredientConfig {
  id: IngredientId;
  label: string;
  /** Render order on the pizza (lower draws underneath higher). */
  layerOrder: number;
  renderIcon: () => ReactNode;
  renderOnPizza: () => ReactNode;
}

const OUTLINE = "#4A2C1A";

const EXTRA_CHEESE_SHREDS = [
  { x: 140, y: 74, w: 20, r: -16 },
  { x: 184, y: 74, w: 19, r: 24 },
  { x: 100, y: 92, w: 18, r: -44 },
  { x: 220, y: 92, w: 19, r: 42 },
  { x: 158, y: 108, w: 20, r: 12 },
  { x: 76, y: 122, w: 18, r: 64 },
  { x: 122, y: 118, w: 19, r: -26 },
  { x: 198, y: 118, w: 20, r: 30 },
  { x: 244, y: 124, w: 18, r: -58 },
  { x: 68, y: 154, w: 19, r: -75 },
  { x: 108, y: 148, w: 20, r: 18 },
  { x: 154, y: 144, w: 19, r: -40 },
  { x: 186, y: 148, w: 20, r: 52 },
  { x: 232, y: 154, w: 18, r: 14 },
  { x: 252, y: 158, w: 17, r: 78 },
  { x: 76, y: 186, w: 19, r: 46 },
  { x: 132, y: 178, w: 20, r: -18 },
  { x: 170, y: 180, w: 19, r: 22 },
  { x: 214, y: 186, w: 19, r: -34 },
  { x: 242, y: 194, w: 18, r: -62 },
  { x: 96, y: 214, w: 19, r: 16 },
  { x: 146, y: 212, w: 20, r: -42 },
  { x: 190, y: 214, w: 19, r: 28 },
  { x: 224, y: 222, w: 18, r: -18 },
  { x: 120, y: 240, w: 19, r: -12 },
  { x: 162, y: 244, w: 20, r: 14 },
  { x: 202, y: 238, w: 18, r: 32 },
  { x: 158, y: 226, w: 17, r: 66 },
];

export const INGREDIENTS: IngredientConfig[] = [
  {
    id: "paprika",
    label: "Paprika",
    layerOrder: 20,
    renderIcon: () => (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path
          d="M14 35 C15 21, 27 14, 38 18 C42 19, 43 24, 38 26 C31 24, 24 29, 23 36 C22 40, 14 40, 14 35 Z"
          fill="#4CAF50"
          stroke={OUTLINE}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M23 41 C25 27, 37 21, 47 26 C51 28, 50 34, 45 34 C38 31, 32 35, 31 42 C30 46, 22 46, 23 41 Z"
          fill="#FFC107"
          stroke={OUTLINE}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M19 49 C24 39, 38 36, 48 43 C52 46, 49 52, 44 50 C38 46, 30 47, 26 52 C23 55, 17 53, 19 49 Z"
          fill="#F44336"
          stroke={OUTLINE}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>
    ),
    renderOnPizza: () => (
      <g stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round">
        {[
          { x: 112, y: 82, r: -28, color: "#F44336" },
          { x: 196, y: 80, r: 35, color: "#4CAF50" },
          { x: 242, y: 132, r: 75, color: "#FFC107" },
          { x: 76, y: 138, r: -72, color: "#4CAF50" },
          { x: 158, y: 126, r: -8, color: "#FFC107" },
          { x: 102, y: 186, r: 52, color: "#F44336" },
          { x: 212, y: 178, r: 124, color: "#F44336" },
          { x: 238, y: 204, r: 145, color: "#4CAF50" },
          { x: 144, y: 242, r: -18, color: "#FFC107" },
          { x: 198, y: 238, r: 22, color: "#4CAF50" },
          { x: 84, y: 212, r: 110, color: "#FFC107" },
        ].map((item, idx) => (
          <path
            key={idx}
            d="M-13 3 C-11 -6, 6 -8, 13 -2 C15 1, 12 4, 8 2 C3 -1, -5 0, -8 5 C-10 8, -14 6, -13 3 Z"
            fill={item.color}
            transform={`translate(${item.x}, ${item.y}) rotate(${item.r})`}
          />
        ))}
      </g>
    ),
  },
  {
    id: "groene-olijven",
    label: "Groene olijven",
    layerOrder: 60,
    renderIcon: () => (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle
          cx="25"
          cy="34"
          r="12"
          fill="#8BC34A"
          stroke={OUTLINE}
          strokeWidth="2.5"
        />
        <circle
          cx="25"
          cy="34"
          r="4.8"
          fill="#FFF4DC"
          stroke={OUTLINE}
          strokeWidth="2.2"
        />
        <circle
          cx="42"
          cy="26"
          r="10"
          fill="#9CCC65"
          stroke={OUTLINE}
          strokeWidth="2.5"
        />
        <circle
          cx="42"
          cy="26"
          r="4"
          fill="#FFF4DC"
          stroke={OUTLINE}
          strokeWidth="2.2"
        />
      </svg>
    ),
    renderOnPizza: () => (
      <g stroke={OUTLINE} strokeWidth="2">
        {[
          { x: 138, y: 74 },
          { x: 214, y: 92 },
          { x: 82, y: 120 },
          { x: 248, y: 152 },
          { x: 158, y: 162 },
          { x: 74, y: 186 },
          { x: 222, y: 218 },
          { x: 118, y: 242 },
          { x: 182, y: 248 },
        ].map((pos, idx) => (
          <g key={idx} transform={`translate(${pos.x}, ${pos.y})`}>
            <circle r="7.5" fill="#8BC34A" />
            <circle r="3" fill="#FFF3D1" />
          </g>
        ))}
      </g>
    ),
  },
  {
    id: "extra-kaas",
    label: "Extra kaas",
    layerOrder: 80,
    renderIcon: () => (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect
          x="14"
          y="24"
          width="24"
          height="6.5"
          rx="3.2"
          fill="#FFE082"
          stroke={OUTLINE}
          strokeWidth="2"
          transform="rotate(-18 26 27)"
        />
        <rect
          x="26"
          y="20"
          width="24"
          height="6.5"
          rx="3.2"
          fill="#FFD54F"
          stroke={OUTLINE}
          strokeWidth="2"
          transform="rotate(24 38 23)"
        />
        <rect
          x="18"
          y="34"
          width="26"
          height="6.5"
          rx="3.2"
          fill="#FFF1B0"
          stroke={OUTLINE}
          strokeWidth="2"
          transform="rotate(8 31 37)"
        />
        <rect
          x="24"
          y="42"
          width="24"
          height="6.5"
          rx="3.2"
          fill="#FFD54F"
          stroke={OUTLINE}
          strokeWidth="2"
          transform="rotate(-14 36 45)"
        />
        <rect
          x="12"
          y="39"
          width="18"
          height="6"
          rx="3"
          fill="#FFE082"
          stroke={OUTLINE}
          strokeWidth="2"
          transform="rotate(28 21 42)"
        />
      </svg>
    ),
    renderOnPizza: () => (
      <g>
        {EXTRA_CHEESE_SHREDS.map((shred, idx) => (
          <rect
            key={idx}
            x={shred.x - shred.w / 2}
            y={shred.y - 3}
            width={shred.w}
            height="6"
            rx="3"
            fill={idx % 2 === 0 ? "#FFF7CC" : "#FFD54F"}
            stroke="#D69C24"
            strokeWidth="1.5"
            transform={`rotate(${shred.r}, ${shred.x}, ${shred.y})`}
          />
        ))}
      </g>
    ),
  },
  {
    id: "cherrytomaatjes",
    label: "Cherrytomaatjes",
    layerOrder: 70,
    renderIcon: () => (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle
          cx="26"
          cy="35"
          r="12"
          fill="#E53935"
          stroke={OUTLINE}
          strokeWidth="2.5"
        />
        <circle cx="26" cy="35" r="8" fill="#FF7043" />
        <circle cx="23" cy="33" r="1.5" fill="#FFF3D1" />
        <circle cx="29" cy="37" r="1.5" fill="#FFF3D1" />
        <circle
          cx="42"
          cy="26"
          r="10"
          fill="#E53935"
          stroke={OUTLINE}
          strokeWidth="2.5"
        />
        <circle cx="42" cy="26" r="6.5" fill="#FF7043" />
        <circle cx="40" cy="24" r="1.3" fill="#FFF3D1" />
        <circle cx="44" cy="28" r="1.3" fill="#FFF3D1" />
      </svg>
    ),
    renderOnPizza: () => (
      <g>
        {[
          { x: 162, y: 72 },
          { x: 96, y: 98 },
          { x: 230, y: 108 },
          { x: 72, y: 164 },
          { x: 244, y: 176 },
          { x: 142, y: 146 },
          { x: 194, y: 182 },
          { x: 100, y: 222 },
          { x: 166, y: 248 },
        ].map((pos, idx) => (
          <g key={idx} transform={`translate(${pos.x}, ${pos.y})`}>
            <circle r="9" fill="#E53935" stroke={OUTLINE} strokeWidth="2" />
            <circle r="5.5" fill="#FF7043" />
            <circle cx="-2" cy="-1.5" r="1" fill="#FFF3D1" />
            <circle cx="2" cy="1.8" r="1" fill="#FFF3D1" />
          </g>
        ))}
      </g>
    ),
  },
  {
    id: "salami",
    label: "Salami",
    layerOrder: 40,
    renderIcon: () => (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle
          cx="28"
          cy="35"
          r="14"
          fill="#C62828"
          stroke={OUTLINE}
          strokeWidth="2.5"
        />
        <circle cx="23" cy="31" r="2" fill="#FFCDD2" />
        <circle cx="33" cy="32" r="1.8" fill="#FFCDD2" />
        <circle cx="27" cy="40" r="2.2" fill="#FFCDD2" />
        <circle
          cx="41"
          cy="26"
          r="11"
          fill="#D32F2F"
          stroke={OUTLINE}
          strokeWidth="2.5"
        />
        <circle cx="38" cy="23" r="1.6" fill="#FFCDD2" />
        <circle cx="44" cy="28" r="1.8" fill="#FFCDD2" />
      </svg>
    ),
    renderOnPizza: () => (
      <g>
        {[
          { x: 126, y: 86 },
          { x: 196, y: 84 },
          { x: 80, y: 142 },
          { x: 240, y: 140 },
          { x: 158, y: 146 },
          { x: 92, y: 204 },
          { x: 228, y: 204 },
          { x: 144, y: 234 },
          { x: 196, y: 234 },
        ].map((pos, idx) => (
          <g key={idx} transform={`translate(${pos.x}, ${pos.y})`}>
            <circle r="13" fill="#C62828" stroke={OUTLINE} strokeWidth="2" />
            <circle cx="-4" cy="-3" r="1.8" fill="#FFCDD2" />
            <circle cx="4" cy="-2" r="1.4" fill="#FFCDD2" />
            <circle cx="-1" cy="5" r="1.9" fill="#FFCDD2" />
            <circle cx="5" cy="4" r="1.2" fill="#FFCDD2" />
          </g>
        ))}
      </g>
    ),
  },
  {
    id: "rode-ui",
    label: "Rode ui",
    layerOrder: 30,
    renderIcon: () => (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle
          cx="28"
          cy="34"
          r="12"
          fill="none"
          stroke="#8E24AA"
          strokeWidth="5"
        />
        <circle
          cx="28"
          cy="34"
          r="14.5"
          fill="none"
          stroke={OUTLINE}
          strokeWidth="2"
        />
        <circle
          cx="40"
          cy="26"
          r="9.5"
          fill="none"
          stroke="#AB47BC"
          strokeWidth="4.5"
        />
        <circle
          cx="40"
          cy="26"
          r="11.8"
          fill="none"
          stroke={OUTLINE}
          strokeWidth="2"
        />
      </svg>
    ),
    renderOnPizza: () => (
      <g fill="none">
        {[
          { x: 108, y: 104, r: 10 },
          { x: 178, y: 78, r: 10 },
          { x: 230, y: 120, r: 10 },
          { x: 76, y: 168, r: 9 },
          { x: 150, y: 178, r: 11 },
          { x: 244, y: 178, r: 9 },
          { x: 118, y: 234, r: 10 },
          { x: 196, y: 232, r: 10 },
        ].map((ring, idx) => (
          <g key={idx} transform={`translate(${ring.x}, ${ring.y})`}>
            <circle r={ring.r} stroke="#9C27B0" strokeWidth="4" />
            <circle r={ring.r + 2} stroke={OUTLINE} strokeWidth="1.5" />
          </g>
        ))}
      </g>
    ),
  },
  {
    id: "groene-pesto",
    label: "Groene pesto",
    layerOrder: 90,
    renderIcon: () => (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path
          d="M14 40 C22 22, 34 46, 42 26 C46 18, 52 24, 48 34 C42 48, 28 32, 20 45 C17 48, 12 45, 14 40 Z"
          fill="#43A047"
          stroke={OUTLINE}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="34" r="1.6" fill="#1B5E20" />
        <circle cx="38" cy="35" r="1.6" fill="#1B5E20" />
        <circle cx="45" cy="27" r="1.4" fill="#1B5E20" />
      </svg>
    ),
    renderOnPizza: () => (
      <g fill="none" strokeLinecap="round">
        {[
          "M86 108 C116 84, 140 124, 170 98 C198 74, 218 110, 236 102",
          "M68 162 C104 138, 134 182, 166 154 C198 128, 224 172, 252 156",
          "M86 214 C118 192, 144 234, 176 208 C202 186, 218 220, 236 210",
        ].map((d, idx) => (
          <g key={idx}>
            <path d={d} stroke={OUTLINE} strokeWidth="8.5" opacity="0.65" />
            <path d={d} stroke="#43A047" strokeWidth="5" />
          </g>
        ))}
      </g>
    ),
  },
  {
    id: "champignons",
    label: "Champignons",
    layerOrder: 10,
    renderIcon: () => (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path
          d="M17 31 C17 20, 47 20, 47 31 C47 34, 42 35, 37 35 L37 46 C37 48, 27 48, 27 46 L27 35 C22 35, 17 34, 17 31 Z"
          fill="#EFE0CC"
          stroke={OUTLINE}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M23 34 C28 32, 36 32, 41 34"
          stroke="#A1887F"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
    renderOnPizza: () => (
      <g stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round">
        {[
          { x: 146, y: 74, r: -18 },
          { x: 214, y: 98, r: 34 },
          { x: 84, y: 122, r: -48 },
          { x: 246, y: 158, r: 58 },
          { x: 164, y: 154, r: 10 },
          { x: 80, y: 192, r: -28 },
          { x: 224, y: 214, r: 36 },
          { x: 132, y: 240, r: -12 },
          { x: 184, y: 244, r: 22 },
        ].map((m, idx) => (
          <path
            key={idx}
            d="M-10 -2 C-10 -10, 10 -10, 10 -2 C10 1, 6 2, 3.5 2 L3.5 9 C3.5 11, -3.5 11, -3.5 9 L-3.5 2 C-6 2, -10 1, -10 -2 Z"
            fill="#EFE0CC"
            transform={`translate(${m.x}, ${m.y}) rotate(${m.r})`}
          />
        ))}
      </g>
    ),
  },
  {
    id: "parma-ham",
    label: "Parma ham",
    layerOrder: 45,
    renderIcon: () => (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path
          d="M11 43 C13 30, 24 23, 35 24 C42 25, 46 18, 53 20 C56 26, 48 37, 38 38 C28 39, 22 47, 13 48 C10 48, 10 46, 11 43 Z"
          fill="#F08CA5"
          fillOpacity="0.88"
          stroke={OUTLINE}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M16 42 C24 33, 36 33, 47 25"
          stroke="#FFE6EE"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    ),
    renderOnPizza: () => (
      <g opacity="0.68" strokeLinejoin="round">
        {/* Large translucent strips spanning almost the full pizza */}
        <g transform="translate(160, 114) rotate(-14)">
          <path
            d="M-84 6 C-62 -14, -22 10, 8 -8 C38 -22, 68 -8, 86 4 C88 12, 76 20, 56 16 C28 10, -4 26, -38 18 C-64 12, -82 18, -84 6 Z"
            fill="#F08CA5"
            stroke={OUTLINE}
            strokeWidth="2"
          />
          <path
            d="M-72 8 C-40 -2, -10 14, 24 2 C48 -6, 68 2, 78 8"
            fill="none"
            stroke="#FFE9F0"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
        <g transform="translate(162, 162) rotate(12)">
          <path
            d="M-92 4 C-66 -12, -26 12, 12 -6 C46 -20, 76 -4, 92 6 C92 15, 78 22, 56 17 C24 10, -8 24, -44 17 C-70 11, -90 16, -92 4 Z"
            fill="#EB7B97"
            stroke={OUTLINE}
            strokeWidth="2"
          />
          <path
            d="M-78 7 C-44 -1, -8 13, 28 3 C54 -4, 72 4, 82 9"
            fill="none"
            stroke="#FFE9F0"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
        <g transform="translate(158, 210) rotate(-10)">
          <path
            d="M-80 4 C-56 -12, -20 10, 12 -6 C40 -18, 66 -6, 80 4 C80 13, 66 20, 46 15 C18 9, -10 22, -42 15 C-64 10, -78 14, -80 4 Z"
            fill="#F08CA5"
            stroke={OUTLINE}
            strokeWidth="2"
          />
          <path
            d="M-66 6 C-38 -2, -6 12, 24 2 C46 -4, 62 3, 72 7"
            fill="none"
            stroke="#FFE9F0"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      </g>
    ),
  },
  {
    id: "bbq-saus",
    label: "BBQ-saus",
    layerOrder: 95,
    renderIcon: () => (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path
          d="M15 39 C23 22, 34 46, 42 26 C46 18, 52 24, 48 34 C42 48, 28 32, 20 45 C17 48, 12 45, 15 39 Z"
          fill="#7B341E"
          stroke={OUTLINE}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M20 38 C24 31, 28 34, 31 37"
          stroke="#A0522D"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
    renderOnPizza: () => (
      <g fill="none" strokeLinecap="round">
        {[
          "M106 86 C132 106, 114 134, 146 140 C176 146, 174 176, 206 184",
          "M78 124 C108 146, 94 176, 130 184 C166 192, 160 222, 198 234",
          "M144 74 C174 94, 158 124, 194 132 C226 140, 224 168, 246 178",
        ].map((d, idx) => (
          <g key={idx}>
            <path d={d} stroke={OUTLINE} strokeWidth="9" opacity="0.65" />
            <path d={d} stroke="#7B341E" strokeWidth="5.4" />
          </g>
        ))}
      </g>
    ),
  },
  {
    id: "kipfilet",
    label: "Kipfilet",
    layerOrder: 35,
    renderIcon: () => (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect
          x="12"
          y="23"
          width="38"
          height="18"
          rx="9"
          fill="#F4C997"
          stroke={OUTLINE}
          strokeWidth="2.5"
          transform="rotate(-18 31 32)"
        />
        <path
          d="M22 29 L27 38 M31 26 L36 35 M40 24 L44 31"
          stroke="#B97A42"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      </svg>
    ),
    renderOnPizza: () => (
      <g stroke={OUTLINE} strokeWidth="2.2">
        {[
          { x: 118, y: 92, r: -24 },
          { x: 204, y: 96, r: 32 },
          { x: 84, y: 158, r: 62 },
          { x: 160, y: 152, r: 10 },
          { x: 234, y: 162, r: -48 },
          { x: 118, y: 222, r: 36 },
          { x: 202, y: 222, r: -22 },
        ].map((piece, idx) => (
          <g key={idx} transform={`translate(${piece.x}, ${piece.y}) rotate(${piece.r})`}>
            <rect
              x="-17"
              y="-8"
              width="34"
              height="16"
              rx="8"
              fill="#F4C997"
            />
            <path
              d="M-8 -4 L-5 4 M0 -4 L3 4 M8 -4 L11 4"
              stroke="#B97A42"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        ))}
      </g>
    ),
  },
];
