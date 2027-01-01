export function ErrorMessage({ message, onRetry }) {
  return (
    <div role="alert">
      <p>{message}</p>
      {onRetry && <button onClick={onRetry}>Retry</button>}
    </div>
  );
}

// onRetry Receives a function from the parent component.