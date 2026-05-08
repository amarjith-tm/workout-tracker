import { MdDelete } from "react-icons/md";

type FilterButtons = {
  filter: string;
  setFilter: (value: string) => void;
  clearCompleted: () => void;
};

export default function FilterButtons({ filter, setFilter, clearCompleted }: FilterButtons) {
  return (
    <div className="flex justify-between">
      <div className="flex gap-2 mb-4">
        <button onClick={() => setFilter("all")} className={"px-4 py-1 bg-blue-50 border border-blue-700 text-blue-800 rounded-full hover:bg-primary hover:text-white"}>
          All
        </button>

        <button onClick={() => setFilter("completed")} className="px-4 py-1 bg-green-50 border border-green-800 text-green-800 rounded-full hover:bg-green-700 hover:text-white">
          Completed
        </button>

        <button onClick={() => setFilter("pending")} className="px-4 py-1 bg-amber-50 border border-amber-700 text-amber-600 rounded-full hover:bg-amber-600 hover:text-white">
          Pending
        </button>
      </div>
      <div>
        <button type="button" onClick={clearCompleted} className="flex items-center gap-2 px-4 py-1 border border-red-700 text-red-600 rounded-full hover:bg-red-600 hover:text-white">
          <MdDelete />
          clear completed
        </button>
      </div>
    </div>
  );
}