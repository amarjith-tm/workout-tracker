type ExerciseStats = {
  total: number;
  completedCount: number;
};

export default function ExerciseStats({ total, completedCount }: ExerciseStats) {
  return (
    <p className="text-sm mb-4">
      Total:{total} | Completed:{completedCount}
    </p>
  );
}