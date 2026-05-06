type ExceriseInput = {
  input: string;
  setInput: (value: string) => void;
  addExercise: () => void;
};

export default function ExerciseInput({ input, setInput, addExercise }: ExceriseInput) {
  return (
    <div className="flex gap-2 mb-4">

      <input type="text" placeholder="Enter Exercise" className="flex-1 py-2 px-6 border border-gray-200 rounded-lg"
        value={input} onChange={(add) => setInput(add.target.value)}
      />
      <button className="bg-blue-700 text-white py-2 px-6 font-semibold rounded-2xl" onClick={addExercise}>Add Excerise</button>

    </div>
  );
}