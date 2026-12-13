import { useEffect, useState } from "react";

export const useDebounce = ({
	delay,
	value,
}: {
	value: string;
	delay: number;
}) => {
	const [debouncedVal, setDebouncedVal] = useState(value);

	useEffect(() => {
		const timerId = setTimeout(() => {
			setDebouncedVal(value);
		}, delay);

		return () => clearTimeout(timerId);
	}, [delay, value]);

	return { debouncedVal };
};
