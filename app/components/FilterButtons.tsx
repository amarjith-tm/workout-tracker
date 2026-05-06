type FilterButtons = {
  filter: string;
  setFilter: (value: string) => void;
};

export default function FilterButtons({ filter, setFilter }: FilterButtons) {
  return (
    <div className="flex gap-2 mb-4">

      <button onClick={() => setFilter("all")} className={"px-4 py-1 border rounded-full hover:bg-gray-400"}>
        All
      </button>

      <button onClick={() => setFilter("completed")} className="px-4 py-1 border rounded-full hover:bg-gray-400">
        Completed
      </button>

      <button onClick={() => setFilter("pending")} className="px-4 py-1 border rounded-full hover:bg-gray-400">
        Pending
      </button>
      
    </div>
  );
}