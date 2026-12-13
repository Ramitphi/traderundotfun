import ContestCard from "./ContestCard";

const DUMMY_CONTEST_IDS = [
  "contest-1",
  "contest-2",
  "contest-3",
  "contest-4",
  "contest-5",
  "contest-6",
];

const ContestsList = () => {
  return (
    <section>
      <div className="mb-5 flex items-center gap-2">
        <h2 className="text-sm font-medium text-zinc-300">
          Available Contests
        </h2>

        <span className="rounded-md bg-zinc-800 px-2 py-0.5 text-xs text-zinc-400">
          {DUMMY_CONTEST_IDS.length}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {DUMMY_CONTEST_IDS.map((id) => (
          <ContestCard key={id} />
        ))}
      </div>
    </section>
  );
};

export default ContestsList;
