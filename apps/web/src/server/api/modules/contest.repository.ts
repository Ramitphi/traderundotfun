import { db } from "../../db";

export const fetchContests = async () => {
	const contests = await db.contest.findMany({
		orderBy: { startTime: "asc" },
		include: {
			_count: {
				select: { contestEntries: true },
			},
		},
	});

	return contests;
};
