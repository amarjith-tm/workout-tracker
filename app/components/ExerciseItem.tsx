type Exercise = {
  id: number;
  name: string;
  completed: boolean;
};

type ExerciseItem = {
  filteredExercises: Exercise[];
  toggleExercise: (id: number) => void;
  deleteExercise: (id: number) => void;
};

export default function ExerciseItem({ filteredExercises, toggleExercise, deleteExercise }: ExerciseItem) {
  return (
    <div className="flex flex-col gap-3">
      {filteredExercises.map((newExcerise) => (
        <div key={newExcerise.id} className="flex items-center justify-between rounded-button px-4 py-3 border border-border gap-4">

          <div className="flex items-center gap-4">
            <input type="checkbox" checked={newExcerise.completed} onChange={() => toggleExercise(newExcerise.id)} className="w-4 h-4" />
            <p className={newExcerise.completed ? "line-through text-gray-400" : "text-black"}>{newExcerise.name}</p>
          </div>

          <div className="flex items-center gap-3">
            <p className={newExcerise.completed ? "bg-green-200 text-green-800 text-sm px-4 py-1 rounded-button" : "bg-amber-200 text-amber-600 text-sm px-4 py-1 rounded-button"}>
              {newExcerise.completed ? "Completed" : "Pending"}
            </p>
            <button className="bg-red-600 text-white px-4 py-1 rounded-button" onClick={() => deleteExercise(newExcerise.id)}>Delete</button>
          </div>

        </div>
      ))}
    </div>
  );
}