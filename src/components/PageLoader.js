"use client";
export default function PageLoader({ loading }) {
  return (
    <div className={`page-loader ${!loading ? "hidden" : ""}`}>
      <div className="loader-icon">🦷</div>
      <p className="loader-text">Preparing your smile experience...</p>
    </div>
  );
}
