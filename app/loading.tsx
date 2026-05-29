export default function Loading() {
  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="glass rounded-lg p-4">
          <div className="skeleton aspect-square rounded-md" />
          <div className="skeleton mt-4 h-5 rounded" />
          <div className="skeleton mt-2 h-4 w-2/3 rounded" />
        </div>
      ))}
    </div>
  );
}
