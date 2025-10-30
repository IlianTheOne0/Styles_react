import moods from "../models/moods.json";

import "../styles/MoodCard.css";

function MoodCard({mood, comment})
{
	const getCardClassNames = () =>
	{
		if (!mood) { return ["base", "default"]; }
		
		const moodExists = moods.moods.includes(mood);
		const classes = ["base", moodExists ? mood.toLowerCase() : "default"];

		return classes;
	}
	
	return (
		<div className={getCardClassNames().join(" ")}>
			{
				mood ?
				(
					<>
						<h2 className="mood-text">Mood: {mood}</h2>
						<p className="mood-comment">{comment || "No comment provided"}</p>
					</>
				)
				:
				(<h2 className="mood-text-default">No mood selected</h2>)
			}
		</div>
	);
}

export default MoodCard;