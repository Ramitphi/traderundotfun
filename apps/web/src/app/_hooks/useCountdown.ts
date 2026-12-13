import { useEffect, useState } from "react";

export const useCountdown = (targetDate: Date) => {
	const targetTime = targetDate.getTime();

	const [remainingTime, setRemainingTime] = useState(() =>
		Math.max(0, targetTime - Date.now()),
	);

	useEffect(() => {
		const updateCountdown = () => {
			const remaining = Math.max(0, targetTime - Date.now());

			setRemainingTime(remaining);

			if (remaining === 0) {
				clearInterval(interval);
			}
		};

		const interval = setInterval(updateCountdown, 1000);

		updateCountdown();

		return () => clearInterval(interval);
	}, [targetTime]);

	const totalSeconds = Math.ceil(remainingTime / 1000);

	const hours = Math.floor(totalSeconds / 3600);
	const minutes = Math.floor((totalSeconds % 3600) / 60);
	const seconds = totalSeconds % 60;

	const formattedTime = [
		`${String(hours).padStart(2, "0")}h`,
		`${String(minutes).padStart(2, "0")}m`,
		`${String(seconds).padStart(2, "0")}s`,
	].join(" : ");

	return {
		hours,
		minutes,
		seconds,
		formattedTime,
		isExpired: remainingTime === 0,
	};
};
