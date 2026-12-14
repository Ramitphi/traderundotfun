import { redirect } from "next/navigation";

/** The game is the product: the home address opens the Runs page. */
export default function Home() {
	redirect("/runs");
}
