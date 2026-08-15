'use client';

interface LoaderProps {
  percent: number;
  isLoaded: boolean;
}

export function Loader({ percent, isLoaded }: LoaderProps) {
  if (isLoaded) return null;

  return (
    <div className="loader" id="loader" role="status" aria-label="Loading frames">
      <div className="loader__brand">PLAY<span>X</span></div>
      <div className="loader__progress-wrap">
        <span className="loader__percent" id="loader-percent">{percent}%</span>
        <div className="loader__bar">
          <div className="loader__bar-fill" id="loader-bar-fill" style={{ width: `${percent}%` }}></div>
        </div>
        <span className="loader__label">Loading experience</span>
      </div>
    </div>
  );
}
