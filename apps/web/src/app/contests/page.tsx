import ContestFilters from "../_components/Contests/ContestFilters";
import ContestsHeader from "../_components/Contests/ContestsHeader";
import ContestsList from "../_components/Contests/ContestsList";

const ContestsPage = () => {
  return (
    <section className="mx-auto w-full max-w-7xl p-6">
      <ContestsHeader />

      <ContestFilters />

      <ContestsList />
    </section>
  );
};

export default ContestsPage;
