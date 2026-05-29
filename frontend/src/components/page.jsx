export default function Page({ title, children }) {
  return (
    <div className="max-w-6xl mx-auto p-6">
      {title && <h2 className="text-2xl font-bold text-blue-800 mb-4">{title}</h2>}
      {children}
    </div>
  );
}
