type LoadingProps = { item?: number; line?: number };

const Loading = ({ item = 1, line = 1 }: LoadingProps) => (
  <div role="status" className="grid gap-4">
    <span className="sr-only">Loading...</span>
    {Array.from({ length: item }, (_, itemIndex) => (
      <div key={itemIndex} className="animate-pulse space-y-4 rounded-md border border-gray-300 p-4">
        {Array.from({ length: line }, (_, lineIndex) => (
          <div key={lineIndex} className="h-3 rounded bg-gray-200" />
        ))}
      </div>
    ))}
  </div>
);

export default Loading;
