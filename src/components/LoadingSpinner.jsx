function LoadingSpinner({ label }) {
  return (
    <div className="status-card" role="status" aria-live="polite">
      <div className="spinner">{label}</div>
    </div>
  )
}

export default LoadingSpinner
