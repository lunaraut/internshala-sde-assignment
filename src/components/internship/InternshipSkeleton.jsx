export default function InternshipSkeleton() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 animate-pulse space-y-3">
      <div className="h-4 w-20 bg-gray-100 rounded-full" />
      <div className="flex items-start gap-4">
        <div className="flex-1 space-y-2">
          <div className="h-5 w-2/3 bg-gray-200 rounded" />
          <div className="h-3 w-1/3 bg-gray-100 rounded" />
        </div>
        <div className="w-12 h-12 rounded bg-gray-100" />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div className="h-3 bg-gray-100 rounded" />
        <div className="h-3 bg-gray-100 rounded" />
        <div className="h-3 bg-gray-100 rounded" />
      </div>
      <div className="flex gap-2">
        <div className="h-4 w-16 bg-gray-100 rounded" />
        <div className="h-4 w-20 bg-gray-100 rounded" />
      </div>
    </div>
  );
}
