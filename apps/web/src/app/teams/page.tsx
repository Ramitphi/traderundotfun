import TeamsHeader from "../_components/MyTeams/TeamsHeader";
import TeamsList from "../_components/MyTeams/TeamsList";

const MyTeamsPage = () => {
	return (
		<main className="mx-auto w-full max-w-7xl p-6">
			<TeamsHeader />

			<TeamsList />
		</main>
	);
};

export default MyTeamsPage;
