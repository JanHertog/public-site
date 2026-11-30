import { INGREDIENTS, type IngredientId } from "./ingredients";

interface PizzaSvgProps {
  selectedIds: IngredientId[];
  extraCheeseLayers?: number;
  className?: string;
}

const ORDERED_INGREDIENTS = [...INGREDIENTS].sort(
  (a, b) => a.layerOrder - b.layerOrder
);

const SHREDS_PER_EXTRA_LAYER = 14;
const GOLDEN_ANGLE = 2.3999632;

function getExtraCheeseLayerShreds(layerIndex: number) {
  const start = layerIndex * SHREDS_PER_EXTRA_LAYER;
  return Array.from({ length: SHREDS_PER_EXTRA_LAYER }, (_, offset) => {
    const idx = start + offset;
    const angle = idx * GOLDEN_ANGLE;
    const radius = 12 + ((idx * 37) % 85);
    return {
      x: Number((160 + Math.cos(angle) * radius).toFixed(1)),
      y: Number((160 + Math.sin(angle) * radius).toFixed(1)),
      w: 17 + (idx % 4),
      r: ((idx * 53) % 180) - 90,
      light: idx % 2 === 0,
    };
  });
}

const BASE_CHEESE_SHREDS = [
  { x: 156, y: 68, w: 18, r: 18 },
  { x: 118, y: 78, w: 17, r: -28 },
  { x: 198, y: 78, w: 18, r: 35 },
  { x: 88, y: 102, w: 17, r: -52 },
  { x: 142, y: 96, w: 19, r: 8 },
  { x: 176, y: 100, w: 17, r: -18 },
  { x: 226, y: 104, w: 17, r: 48 },
  { x: 72, y: 136, w: 18, r: 72 },
  { x: 108, y: 128, w: 19, r: 22 },
  { x: 150, y: 126, w: 18, r: -34 },
  { x: 196, y: 126, w: 19, r: 12 },
  { x: 242, y: 136, w: 17, r: -68 },
  { x: 66, y: 168, w: 17, r: -82 },
  { x: 96, y: 162, w: 19, r: -14 },
  { x: 134, y: 156, w: 18, r: 40 },
  { x: 172, y: 154, w: 19, r: -24 },
  { x: 214, y: 160, w: 18, r: 30 },
  { x: 248, y: 170, w: 17, r: 85 },
  { x: 78, y: 198, w: 18, r: 54 },
  { x: 116, y: 192, w: 19, r: -38 },
  { x: 156, y: 186, w: 18, r: 16 },
  { x: 196, y: 192, w: 18, r: -12 },
  { x: 234, y: 202, w: 17, r: -48 },
  { x: 98, y: 226, w: 18, r: 26 },
  { x: 140, y: 220, w: 19, r: -20 },
  { x: 180, y: 222, w: 18, r: 34 },
  { x: 218, y: 228, w: 17, r: -30 },
  { x: 126, y: 246, w: 17, r: 10 },
  { x: 164, y: 250, w: 18, r: -14 },
  { x: 198, y: 244, w: 17, r: 28 },
  { x: 154, y: 142, w: 15, r: 62 },
  { x: 120, y: 166, w: 16, r: -58 },
  { x: 188, y: 172, w: 16, r: 50 },
  { x: 162, y: 208, w: 16, r: -45 },
];

export default function PizzaSvg({
  selectedIds,
  extraCheeseLayers = 0,
  className,
}: PizzaSvgProps) {
  const selectedSet = new Set(selectedIds);

  return (
    <svg
      viewBox="0 0 320 320"
      className={className}
      role="img"
      aria-label="Jouw zelfgemaakte pizza"
    >
      {/* Subtle drop shadow under wooden pizza board */}
      <circle cx="160" cy="166" r="146" fill="#C9A882" opacity="0.45" />

      {/* Wooden pizza board */}
      <circle
        cx="160"
        cy="160"
        r="146"
        fill="#D8A46B"
        stroke="#4A2C1A"
        strokeWidth="4"
      />
      <circle
        cx="160"
        cy="160"
        r="138"
        fill="none"
        stroke="#C58E54"
        strokeWidth="2"
        strokeDasharray="12 8"
      />

      {/* Pizza crust (normal dough) */}
      <circle
        cx="160"
        cy="160"
        r="126"
        fill="#EAB86A"
        stroke="#4A2C1A"
        strokeWidth="3.5"
      />
      {/* Warm baked crust spots */}
      <g fill="#D49442" opacity="0.65">
        <ellipse cx="102" cy="64" rx="10" ry="4" transform="rotate(-32 102 64)" />
        <ellipse cx="222" cy="68" rx="9" ry="4" transform="rotate(35 222 68)" />
        <ellipse cx="268" cy="164" rx="4" ry="11" transform="rotate(6 268 164)" />
        <ellipse cx="52" cy="158" rx="4" ry="10" transform="rotate(-8 52 158)" />
        <ellipse cx="120" cy="264" rx="11" ry="4" transform="rotate(20 120 264)" />
        <ellipse cx="218" cy="256" rx="10" ry="4" transform="rotate(-28 218 256)" />
      </g>

      {/* Fixed tomato sauce */}
      <circle
        cx="160"
        cy="160"
        r="109"
        fill="#D93B2B"
        stroke="#B52B1E"
        strokeWidth="2.5"
      />

      {/* Fixed base grated cheese scattered so tomato sauce remains visible underneath */}
      <g>
        {BASE_CHEESE_SHREDS.map((shred, idx) => (
          <rect
            key={idx}
            x={shred.x - shred.w / 2}
            y={shred.y - 2.6}
            width={shred.w}
            height="5.2"
            rx="2.6"
            fill={idx % 2 === 0 ? "#FFE68A" : "#FFF2B2"}
            stroke="#E3B548"
            strokeWidth="1.2"
            transform={`rotate(${shred.r}, ${shred.x}, ${shred.y})`}
          />
        ))}
      </g>

      {/* Active toggleable toppings in visual layer order */}
      {ORDERED_INGREDIENTS.map((ingredient) =>
        selectedSet.has(ingredient.id) ? (
          <g key={ingredient.id} className="pizza-topping-layer">
            {ingredient.renderOnPizza()}
          </g>
        ) : null
      )}

      {/* Hold-added extra-extra cheese on top of everything else (even sauces) */}
      {Array.from({ length: extraCheeseLayers }, (_, layerIdx) => (
        <g
          key={`extra-extra-cheese-${layerIdx}`}
          className="pizza-topping-layer"
        >
          {getExtraCheeseLayerShreds(layerIdx).map((shred, shredIdx) => (
            <rect
              key={shredIdx}
              x={shred.x - shred.w / 2}
              y={shred.y - 3}
              width={shred.w}
              height="6"
              rx="3"
              fill={shred.light ? "#FFF7CC" : "#FFD54F"}
              stroke="#D69C24"
              strokeWidth="1.5"
              transform={`rotate(${shred.r}, ${shred.x}, ${shred.y})`}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
