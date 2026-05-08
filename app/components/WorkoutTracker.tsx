"use client";
import { useEffect, useState } from "react";
import ExerciseInput from "@/app/components/ExerciseInput";
import ExerciseStats from "@/app/components/ExerciseStats";
import FilterButtons from "@/app/components/FilterButtons";
import ExerciseItem from "@/app/components/ExerciseItem";

//id.1,name pushup,completed false or true
type Exercise = {
  id: number;
  name: string;
  completed: boolean;
}

export default function WorkoutTracker() {

  //all list and localStorage
  const [exercises, setExercises] = useState<Exercise[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("exercises");
    if (stored) {
      setExercises(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("exercises", JSON.stringify(exercises));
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

  function clearCompleted() {
    setExercises(exercises.filter((exercise) => !exercise.completed));
    setFilter("all");
  }

  const filteredExercises = exercises.filter((exercise) => {
    if (filter === "completed") return exercise.completed;
    if (filter === "pending") return !exercise.completed;
    return true;
  });

  return (
    <div className="min-h-14 flex flex-col items-center justify-center py-12 px-4">
      <div className="max-w-2xl w-full rounded-xl p-8 bg-white ">

        <h2 className="text-2xl font-bold text-center mb-6">Workout Tracker</h2>

        <ExerciseInput input={input} setInput={setInput} addExercise={addExercise} />

        <ExerciseStats total={exercises.length} completedCount={completedCount} />

        <FilterButtons filter={filter} setFilter={setFilter} clearCompleted={clearCompleted} />

        <ExerciseItem filteredExercises={filteredExercises} toggleExercise={toggleExercise} deleteExercise={deleteExercise} />

        <p className="text-sm text-center text-gray mt-7">Data is saved in local storage. It should persisit after refresh</p>

      </div>
    </div>
  );
}