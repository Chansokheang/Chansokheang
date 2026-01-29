interface SkeletonProps {
  lines?: number;
}

const Skeleton = ({ lines = 3 }: SkeletonProps) => {
  return (
    <div className="animate-pulse space-y-3">
      {Array.from({ length: lines }).map((_, index) => (
        <div
          key={index}
          className="h-4 rounded-full bg-ink-100 dark:bg-ink-700"
        />
      ))}
    </div>
  );
};

export default Skeleton;
