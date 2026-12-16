import { useEffect, useId, useRef, useState } from 'react';
import {
  Chart,
  LineController,
  BarController,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

Chart.register(
  LineController,
  BarController,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Filler,
  Tooltip,
  Legend
);

export default function ProjectChart({ previewChart, triggerRef }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const canvasRef = useRef(null);
  const chartInstanceRef = useRef(null);
  const tabPanelId = useId();

  const charts = previewChart?.charts || [];
  const activeChart = charts[activeIndex] || charts[0];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !triggerRef?.current) {
      setInView(true);
      return;
    }

    const st = ScrollTrigger.create({
      trigger: triggerRef.current,
      start: 'top 72%',
      once: true,
      onEnter: () => setInView(true),
    });

    return () => st.kill();
  }, [triggerRef]);

  useEffect(() => {
    if (!inView || !canvasRef.current || !activeChart) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const ctx = canvasRef.current.getContext('2d');
    chartInstanceRef.current = new Chart(ctx, {
      type: activeChart.type,
      data: {
        labels: activeChart.labels,
        datasets: activeChart.datasets,
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: prefersReducedMotion
          ? false
          : {
              duration: 900,
              easing: 'easeOutQuart',
            },
        plugins: {
          legend: {
            labels: {
              color: '#f3efe6',
              font: {
                family: 'JetBrains Mono, monospace',
                size: 11,
              },
              boxWidth: 12,
            },
          },
          tooltip: {
            backgroundColor: '#08080a',
            borderColor: '#c81018',
            borderWidth: 1,
            titleColor: '#f3efe6',
            bodyColor: '#f3efe6',
            titleFont: { family: 'JetBrains Mono, monospace' },
            bodyFont: { family: 'Space Grotesk, sans-serif' },
          },
        },
        scales: {
          x: {
            ticks: {
              color: 'rgba(243, 239, 230, 0.72)',
              font: { family: 'JetBrains Mono, monospace', size: 10 },
            },
            grid: {
              color: 'rgba(243, 239, 230, 0.08)',
            },
          },
          y: {
            beginAtZero: true,
            ticks: {
              color: 'rgba(243, 239, 230, 0.72)',
              font: { family: 'JetBrains Mono, monospace', size: 10 },
            },
            grid: {
              color: 'rgba(243, 239, 230, 0.1)',
            },
          },
        },
      },
    });

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, [inView, activeChart]);

  if (!activeChart) return null;

  return (
    <div className="chart-panel">
      <div className="chart-panel-top">
        <span className="chart-preview-badge">{previewChart.badge}</span>
        <div className="chart-tabs" role="tablist" aria-label="Illustrative chart layout views">
          {charts.map((chart, idx) => (
            <button
              key={chart.id}
              type="button"
              role="tab"
              aria-selected={activeIndex === idx}
              aria-controls={tabPanelId}
              className={`chart-tab ${activeIndex === idx ? 'is-active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            >
              {chart.tabLabel}
            </button>
          ))}
        </div>
      </div>

      <div id={tabPanelId} role="tabpanel" className="chart-canvas-wrap">
        <canvas ref={canvasRef} aria-label={`${activeChart.tabLabel} conceptual chart`} />
      </div>

      <p className="chart-caption">{previewChart.disclaimer}</p>
    </div>
  );
}
