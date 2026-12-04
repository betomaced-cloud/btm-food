import React, { useId, useMemo, useState } from 'react';

export interface AdmPeakPoint {
  label: string;
  value: number;
}

interface AdmPeakChartProps {
  title: string;
  subtitle?: string;
  totalLabel: string;
  data: AdmPeakPoint[];
  valueFormatter?: (val: number) => string;
  variant?: 'orange' | 'light';
  headerRight?: React.ReactNode;
}

export const AdmPeakChart: React.FC<AdmPeakChartProps> = ({
  title,
  subtitle,
  totalLabel,
  data,
  valueFormatter = (v) => String(Math.round(v)),
  variant = 'orange',
  headerRight,
}) => {
  const gradId = useId().replace(/:/g, '');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const isOrange = variant === 'orange';

  const safeData = useMemo(
    () =>
      data.length > 0
        ? data
        : [
            { label: '-', value: 0 },
            { label: '-', value: 0 },
          ],
    [data]
  );

  const width = 460;
  const height = 164;
  const padLeft = 14;
  const padRight = 14;
  const padTop = 18;
  const padBottom = 28;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const maxVal = useMemo(() => {
    const m = Math.max(...safeData.map((d) => d.value), 0);
    return m > 0 ? m * 1.18 : 1;
  }, [safeData]);

  const points = useMemo(() => {
    const count = safeData.length;
    return safeData.map((d, idx) => {
      const x =
        count === 1
          ? padLeft + innerW / 2
          : padLeft + (idx / (count - 1)) * innerW;
      const clamped = Math.max(0, d.value);
      const y = padTop + innerH - (clamped / maxVal) * innerH;
      return {
        x,
        y,
        label: d.label,
        value: d.value,
      };
    });
  }, [safeData, innerW, innerH, maxVal]);

  const polylineStr = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaPath =
    points.length > 0
      ? `M ${points[0].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} ` +
        points.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ') +
        ` L ${points[points.length - 1].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} Z`
      : '';

  const peakPoint = points.reduce(
    (best, curr) => (curr.value >= best.value ? curr : best),
    points[0]
  );

  const activePoint =
    hoveredIdx !== null && points[hoveredIdx] ? points[hoveredIdx] : peakPoint;

  const strokeColor = isOrange ? '#FFFFFF' : '#FF6A00';
  const gridColor = isOrange ? 'rgba(255,255,255,0.22)' : '#E2E8F0';
  const axisLabelColor = isOrange ? 'rgba(255,255,255,0.88)' : '#64748B';

  return (
    <div
      className={`rounded-xl p-4 shadow-sm flex flex-col justify-between gap-2 border ${
        isOrange
          ? 'bg-gradient-to-br from-[#FF6A00] to-[#EA580C] text-white border-[#E55F00]'
          : 'bg-white text-slate-900 border-slate-200'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p
            className={`text-[11px] font-bold uppercase tracking-wider ${
              isOrange ? 'text-white/90' : 'text-slate-500'
            }`}
          >
            {title}
          </p>
          <div className="flex items-baseline gap-2 mt-0.5">
            <span
              className={`text-xl font-extrabold font-mono-num ${
                isOrange ? 'text-white' : 'text-slate-900'
              }`}
            >
              {totalLabel}
            </span>
            {subtitle && (
              <span
                className={`text-[11px] font-medium ${
                  isOrange ? 'text-white/80' : 'text-slate-500'
                }`}
              >
                {subtitle}
              </span>
            )}
          </div>
        </div>
        {headerRight && <div className="shrink-0">{headerRight}</div>}
      </div>

      <div className="relative pt-1">
        <div
          className={`flex items-center justify-between text-[11px] mb-1 ${
            isOrange ? 'text-white/90' : 'text-slate-500'
          }`}
        >
          <span>
            {hoveredIdx !== null ? 'Selecionado' : 'Pico'}:{' '}
            <strong className={isOrange ? 'text-white' : 'text-slate-800'}>
              {activePoint.label}
            </strong>
          </span>
          <span
            className={`font-mono-num font-extrabold ${
              isOrange ? 'text-white' : 'text-[#FF6A00]'
            }`}
          >
            {valueFormatter(activePoint.value)}
          </span>
        </div>

        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-36 overflow-visible select-none"
          role="img"
          aria-label={title}
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={strokeColor}
                stopOpacity={isOrange ? '0.32' : '0.24'}
              />
              <stop offset="100%" stopColor={strokeColor} stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {[0, 0.33, 0.66, 1].map((ratio, idx) => {
            const y = padTop + innerH * ratio;
            return (
              <line
                key={idx}
                x1={padLeft}
                x2={width - padRight}
                y1={y}
                y2={y}
                stroke={gridColor}
                strokeWidth="1"
                strokeDasharray={ratio === 1 ? undefined : '3 3'}
              />
            );
          })}

          {areaPath && <path d={areaPath} fill={`url(#${gradId})`} />}

          {polylineStr && (
            <polyline
              fill="none"
              stroke={strokeColor}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={polylineStr}
            />
          )}

          {points.map((p, idx) => {
            const isHovered = hoveredIdx === idx;
            const isPeak = p === peakPoint && hoveredIdx === null;
            const showLabel =
              points.length <= 8 ||
              idx === 0 ||
              idx === points.length - 1 ||
              idx % Math.ceil(points.length / 6) === 0;

            return (
              <g key={`${p.label}-${idx}`}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isHovered || isPeak ? 4.5 : 3}
                  fill={
                    isOrange
                      ? isHovered || isPeak
                        ? '#FFFFFF'
                        : '#FF6A00'
                      : isHovered || isPeak
                      ? '#FF6A00'
                      : '#FFFFFF'
                  }
                  stroke={strokeColor}
                  strokeWidth="2"
                />
                {showLabel && (
                  <text
                    x={p.x}
                    y={height - 6}
                    textAnchor="middle"
                    fontSize="10"
                    fill={axisLabelColor}
                    className="font-mono-num"
                  >
                    {p.label}
                  </text>
                )}
                <rect
                  x={p.x - innerW / Math.max(points.length * 2, 4)}
                  y={0}
                  width={Math.max(16, innerW / Math.max(points.length, 1))}
                  height={height}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(idx)}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};
