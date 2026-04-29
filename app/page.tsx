"use client";
import { useEffect, useState } from "react";

//id.1,name pushup,completed false or true
type Exercise = {
  id: number;
  name: string;
  completed: boolean;
}


export default function Home() {

  //all list and localStorage
  const [exercises, setExercises] = useState<Exercise[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem("exercises");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem("exercises", JSON.stringify(exercises));
    }
  }, [exercises]);

  //input value
  const [input, setInput] = useState("");


  //add new Excerise
  function addExercise() {

    if (input.trim() === "") return;

    //new create exercise
    const newExercise: Exercise = {
      id: Date.now(),
      name: input,
      completed: false,
    }

    //add list
    setExercises([...exercises, newExercise]);

    //clear input box 
    setInput("");

  }

  //count completed
  const completedCount = exercises.filter((newExcerise) => newExcerise.completed).length;

  //completed - pending
  function toggleExercise(id: number) {

    const updated = exercises.map((newExcerise) => {
      if (newExcerise.id === id) {
        return { ...newExcerise, completed: !newExcerise.completed };
      }
      return newExcerise;
    })

    setExercises(updated);
  }

  //delete
  function deleteExercise(id: number) {
    const remove = exercises.filter((newExcerise) => newExcerise.id !== id);
    setExercises(remove)
  }

  //filter ALL,COMPLETED,PENDING
  const [filter, setFilter] = useState("all");

  const filteredExercises = exercises.filter((exercise) => {
    if (filter === "completed") return exercise.completed;
    if (filter === "pending") return !exercise.completed;
    return true;
  });

  return (
    <div className="min-h-14 flex flex-col items-center justify-center py-12 px-4">
      <div className="max-w-2xl w-full rounded-xl p-8 bg-white ">

        <h2 className="text-2xl font-bold text-center mb-6">Workout Tracker</h2>

        {/* input add button */}
        <div className="flex gap-2 mb-4">

          <input type="text" placeholder="Enter Excerise" className="flex-1 py-2 px-6 border border-gray-200 rounded-lg"
            value={input}
            onChange={(add) => setInput(add.target.value)}
          />
          <button className="bg-blue-700 text-white font-semibold py-2 px-6 rounded-2xl" onClick={addExercise}>Add Excerise</button>

        </div>

        <p className="text-sm mb-4"> Total:{exercises.length} | Completed:{completedCount} </p>

        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setFilter("all")}
            className={"px-4 py-1 border rounded-full hover:bg-gray-400"}
          >
            All
          </button>
          <button
            onClick={() => setFilter("completed")}
            className="px-4 py-1 border rounded-full hover:bg-gray-400"
          >
            Completed
          </button>
          <button
            onClick={() => setFilter("pending")}
            className="px-4 py-1 border rounded-full hover:bg-gray-400"
          >
            Pending
          </button>
        </div>

        <div className="flex flex-col gap-3">

          {filteredExercises.map((newExcerise) => (
            <div key={newExcerise.id} className="flex items-center justify-between rounded-lg px-4 py-3 border border-gray-200 gap-4">

              <div className="flex items-center gap-4">
                <input type="checkbox" checked={newExcerise.completed} onChange={() => toggleExercise(newExcerise.id)} className="w-4 h-4"
                />
                <p className={newExcerise.completed ? "line-through text-gray-400" : "text-balck"}>{newExcerise.name}</p>
              </div>

              <div className="flex items-center gap-3">
                <p className={newExcerise.completed ? "bg-green-200 text-green-800 text-sm px-4 py-1 rounded-full" : "bg-amber-200 text-amber-600 text-sm px-4 py-1 rounded-full"}>
                  {newExcerise.completed ? "completed" : "Pending"}
                </p>
                <button className="bg-red-600 text-white px-4 py-1 rounded-full" onClick={() => deleteExercise(newExcerise.id)}>Delete</button>
              </div>

            </div>
          ))}
        </div>

        <p className="text-sm text-center text-gray mt-7">Data is saved in local storage. It should persisit after refresh</p>

      </div>

    </div>
  );
}
