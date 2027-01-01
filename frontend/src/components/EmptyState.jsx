export function EmptyState({ message, children }) {
  return (
    <div>
      <p>{message}</p>
      {children}
    </div>
  );
}