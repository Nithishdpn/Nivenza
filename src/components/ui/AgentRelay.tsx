"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { ChevronDown } from "lucide-react";
import "./AgentRelay.css";

const SEGMENTS = [0.36, 0.22, 0.11, 0.04];

export interface RelayHighlightSegment {
  text: string;
  highlight?: boolean;
}

export interface RelayAgent {
  id: string;
  name: string;
  task?: string;
  details?: string | RelayHighlightSegment[];
  color?: string;
  icon?: ReactNode;
  disabled?: boolean;
}

const DEFAULT_TEAM: RelayAgent[] = [
  { id: "scout", name: "Scout", task: "Research", color: "#46bfa6" },
  { id: "studio", name: "Studio", task: "Design", color: "#a689ff" },
  { id: "forge", name: "Forge", task: "Engineering", color: "#fc995c" },
];

function DefaultMark({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      width="20"
      height="20"
      aria-hidden="true"
    >
      {index % 3 === 0 ? (
        <>
          {Array.from({ length: 10 }, (_, i) => (
            <rect
              key={i}
              x="10.65"
              y="1"
              width="2.7"
              height="7.9"
              rx="1.35"
              transform={`rotate(${i * 36} 12 12)`}
            />
          ))}
        </>
      ) : index % 3 === 1 ? (
        <path d="M12 12A10 10 0 0 1 2 2h10zm0 0a10 10 0 0 1 10-10v10zm0 0a10 10 0 0 1 10 10H12zm0 0A10 10 0 0 1 2 22V12z" />
      ) : (
        <path d="m1 18 7-13h4l-7 13zm6 0 7-13h4l-7 13zm6 0 5.2-9.6L23 18z" />
      )}
    </svg>
  );
}

export interface AgentRelayProps {
  agents?: RelayAgent[];
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (id: string | null) => void;
  label?: string;
  sourceIcon?: ReactNode;
  width?: number | string;
  spacing?: number;
  duration?: number;
  showTasks?: boolean;
  expandSelected?: boolean;
  allowCollapse?: boolean;
  colored?: boolean;
  disabled?: boolean;
  className?: string;
}

export function AgentRelay({
  agents = DEFAULT_TEAM,
  value,
  defaultValue,
  onChange,
  label = "Router",
  sourceIcon,
  width = 356,
  spacing = 12,
  duration = 720,
  showTasks = true,
  expandSelected = false,
  allowCollapse = false,
  colored = true,
  disabled = false,
  className = "",
}: AgentRelayProps) {
  const available = agents.filter((a) => !a.disabled);
  const [local, setLocal] = useState<string | null>(
    defaultValue === undefined
      ? (agents.find((a) => !a.disabled)?.id ?? null)
      : defaultValue
  );

  const selectedId = value !== undefined ? value : local;
  const selected =
    selectedId !== null
      ? (agents.find((a) => a.id === selectedId) ?? null)
      : null;

  const listRef = useRef<HTMLDivElement | null>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pulseRef = useRef<SVGGElement | null>(null);
  const hubRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef<HTMLSpanElement | null>(null);
  const speedRef = useRef(duration);

  const [wireMetrics, setWireMetrics] = useState<{
    height: number;
    centers: number[];
  }>(() => {
    const gap = Math.max(0, spacing);
    const h = showTasks ? 62 : 48;
    const step = h + gap;
    return {
      height: Math.max(1, agents.length * step - gap),
      centers: agents.map((_, i) => i * step + h / 2),
    };
  });

  useEffect(() => {
    speedRef.current = duration;
  }, [duration]);

  const measureWires = useCallback(() => {
    const listEl = listRef.current;
    if (!listEl) return;
    const listHeight = Math.max(1, listEl.offsetHeight);
    const nextCenters = agents.map((_, i) => {
      const btn = optionRefs.current[i];
      if (!btn) return ((i + 0.5) * listHeight) / Math.max(1, agents.length);
      return btn.offsetTop + btn.offsetHeight / 2;
    });
    setWireMetrics({ height: listHeight, centers: nextCenters });
  }, [agents]);

  useLayoutEffect(() => {
    measureWires();
  }, [measureWires, selectedId]);

  useEffect(() => {
    const listEl = listRef.current;
    if (!listEl || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => measureWires());
    ro.observe(listEl);
    optionRefs.current.forEach((btn) => {
      if (btn) ro.observe(btn);
    });
    return () => ro.disconnect();
  }, [measureWires]);

  useEffect(() => {
    if (
      !selected?.id ||
      !pulseRef.current ||
      !hubRef.current ||
      !targetRef.current ||
      !speedRef.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const ms = Math.max(100, speedRef.current);
    const trail = Array.from(pulseRef.current.children).map((path, i) => {
      const len = SEGMENTS[i] ?? 0.1;
      return path.animate(
        [
          { strokeDashoffset: String(0.08 + len), opacity: 0 },
          { strokeDashoffset: String(len - 0.31), opacity: 1, offset: 0.26 },
          { strokeDashoffset: String(len - 0.94), opacity: 1, offset: 0.72 },
          { strokeDashoffset: String(len - 1.42), opacity: 0 },
        ],
        { duration: ms, easing: "cubic-bezier(.36,0,.26,1)" }
      );
    });

    const spin = hubRef.current.animate(
      sourceIcon
        ? [
            { transform: "scale(1)" },
            { transform: "scale(0.92)", offset: 0.35 },
            { transform: "scale(1.06)", offset: 0.7 },
            { transform: "scale(1)" },
          ]
        : [{ transform: "rotate(0deg)" }, { transform: "rotate(90deg)" }],
      {
        duration: ms * 0.84,
        easing: "cubic-bezier(.2,.82,.22,1)",
      }
    );

    const arrival = targetRef.current.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(0.9)", offset: 0.28 },
        { transform: "scale(1.09)", offset: 0.58 },
        { transform: "scale(1)" },
      ],
      { delay: ms * 0.5, duration: ms * 0.63 }
    );

    return () => {
      [...trail, spin, arrival].forEach((anim) => anim.cancel());
    };
  }, [selected?.id, sourceIcon]);

  if (!agents.length) return null;

  const choose = (agent: RelayAgent) => {
    if (disabled || agent.disabled) return;
    if (selected?.id === agent.id) {
      if (!allowCollapse) return;
      if (value === undefined) setLocal(null);
      onChange?.(null);
      return;
    }
    if (value === undefined) setLocal(agent.id);
    onChange?.(agent.id);
  };

  const gap = Math.max(0, spacing);
  const wireFor = (index: number) => {
    const startY = wireMetrics.height / 2;
    const endY =
      wireMetrics.centers[index] ??
      ((index + 0.5) * wireMetrics.height) / agents.length;
    return `M0 ${startY} C68 ${startY} 52 ${endY} 120 ${endY}`;
  };

  const selectedIndex = selected ? agents.indexOf(selected) : -1;
  const activePath = selectedIndex >= 0 ? wireFor(selectedIndex) : "";
  const styleFor = (agent: RelayAgent | null) =>
    ({
      "--ar-tint": colored && agent?.color ? agent.color : "var(--ar-fg)",
    }) as CSSProperties;

  return (
    <div
      className={`agent-relay ${className}`}
      style={{ width, gap: 0, ...styleFor(selected) }}
      role={expandSelected ? "region" : "radiogroup"}
      aria-label="PJN Technology Capabilities Relay"
      aria-disabled={disabled}
    >
      <div className="agent-relay__source">
        <div
          ref={hubRef}
          className="flex items-center justify-center"
          aria-hidden="true"
        >
          {sourceIcon ?? (
            <svg
              viewBox="0 0 28 28"
              width="28"
              height="28"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {[0, 90, 180, 270].map((angle) => (
                <path
                  key={angle}
                  d="M14 14C14 3 19 1 22 4C26 8 20 14 14 14Z"
                  transform={`rotate(${angle} 14 14)`}
                />
              ))}
            </svg>
          )}
        </div>
        {label && <span className="agent-relay__label">{label}</span>}
      </div>

      <svg
        className="agent-relay__wires"
        viewBox={`0 0 120 ${wireMetrics.height}`}
        style={{ height: wireMetrics.height }}
        preserveAspectRatio="none"
        aria-hidden="true"
        fill="none"
      >
        {agents.map((a, i) => (
          <path
            key={a.id}
            d={wireFor(i)}
            stroke="currentColor"
            opacity="0.18"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {selected && activePath && (
          <g stroke="var(--ar-tint)" strokeWidth="1.8" strokeLinecap="round">
            <path d={activePath} opacity="0.88" vectorEffect="non-scaling-stroke" />
            <g ref={pulseRef}>
              {SEGMENTS.map((len, i) => (
                <path
                  key={len}
                  d={activePath}
                  pathLength="1"
                  stroke={i === 3 ? "white" : undefined}
                  strokeOpacity={i === 3 ? 0.95 : 0.34 + i * 0.25}
                  strokeWidth={4 - i * 0.62}
                  strokeDasharray={`${len} 2`}
                  strokeDashoffset=".45"
                  opacity="0"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>
          </g>
        )}
      </svg>

      <div ref={listRef} className="agent-relay__list" style={{ gap }}>
        {agents.map((a, i) => {
          const active = selected?.id === a.id;
          let hlCount = 0;

          return (
            <button
              type="button"
              ref={(node) => {
                optionRefs.current[i] = node;
              }}
              key={a.id}
              data-pillar-card
              role={expandSelected ? undefined : "radio"}
              aria-checked={expandSelected ? undefined : active}
              aria-expanded={expandSelected ? active : undefined}
              tabIndex={
                expandSelected || active || (!selected && i === 0) ? 0 : -1
              }
              disabled={disabled || a.disabled}
              className="agent-relay__option"
              style={styleFor(a)}
              onClick={() => choose(a)}
              onKeyDown={(e) => {
                const keys = [
                  "ArrowDown",
                  "ArrowRight",
                  "ArrowUp",
                  "ArrowLeft",
                  "Home",
                  "End",
                ];
                if (!keys.includes(e.key)) return;
                e.preventDefault();
                const delta = keys.indexOf(e.key) < 2 ? 1 : -1;
                const next =
                  e.key === "Home"
                    ? available[0]
                    : e.key === "End"
                      ? available[available.length - 1]
                      : available[
                          (available.indexOf(a) + delta + available.length) %
                            available.length
                        ];
                if (!next) return;
                optionRefs.current[agents.indexOf(next)]?.focus();
                choose(next);
              }}
            >
              <div className="agent-relay__row">
                <span
                  className="agent-relay__mark"
                  ref={active ? targetRef : undefined}
                  aria-hidden="true"
                >
                  {a.icon ?? <DefaultMark index={i} />}
                </span>
                <span className="agent-relay__text">
                  <span className="block text-[15px] sm:text-[17px] font-medium text-slate-950 dark:text-[#fafafa]">
                    {a.name}
                  </span>
                  {showTasks && a.task && (
                    <span className="agent-relay__task">{a.task}</span>
                  )}
                </span>
                {expandSelected ? (
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 dark:text-[#a4a4ab] ${
                      active ? "rotate-180 text-slate-900 dark:text-white" : ""
                    }`}
                    aria-hidden="true"
                  />
                ) : (
                  <span className="agent-relay__indicator" aria-hidden="true" />
                )}
              </div>

              {expandSelected && a.details && (
                <div
                  className="agent-relay__details"
                  data-open={active ? "true" : "false"}
                >
                  <div className="agent-relay__details-inner">
                    <p className="pt-2.5 pb-1 text-[13px] sm:text-[14.5px] leading-[1.65] text-slate-600 dark:text-[#a4a4ab]">
                      {Array.isArray(a.details)
                        ? a.details.map((seg, idx) =>
                            seg.highlight ? (
                              <mark
                                key={idx}
                                className="agent-relay__hl"
                                style={
                                  {
                                    "--ar-hl-order": hlCount++,
                                  } as CSSProperties
                                }
                              >
                                {seg.text}
                              </mark>
                            ) : (
                              <span key={idx}>{seg.text}</span>
                            )
                          )
                        : a.details}
                    </p>
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default AgentRelay;
