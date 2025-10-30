import { useState } from "react";
import MoodCard from "./MoodCard";

import moods from "../models/moods.json"

import "../styles/MoodForm.css";

function MoodForm()
{
	const [mood, setMood] = useState(null);
	const [comment, setComment] = useState("");
	const [history, setHistory] = useState([]);

	const handleMoodSelect = (selectedMood) => { setMood(selectedMood); }
	const handleCommentChange = (event) => { setComment(event.target.value); }
	const handleSubmit = () =>
	{
		if (!mood) { alert("Please select a mood before submitting"); return; }
		const newCard = { mood, comment };

		setHistory([...history, newCard]);
		setMood(null);
		setComment("");

		alert(`Your mood is ${mood} today and your comment is: ${comment}`);
	}

	return (
		<div className="container">
			<h2>Mood Selector</h2>
			<div>
				{ moods.moods.map((mood) => { return (<button key={mood} className="mood-button" onClick={() => handleMoodSelect(mood)}>{mood.charAt(0).toUpperCase() + mood.slice(1)}</button>); }) }
			</div>
			<div className="comment-container">
				<textarea className="comment-box" placeholder="What affected your mood?" value={comment} onChange={handleCommentChange}/>
			</div>
			<button className="submit-button" onClick={handleSubmit}>Submit</button>

			<hr className="hr"/>

			<h3>History of Moods</h3>
			{
				history.length === 0 ?
				(<p>No moods submitted yet</p>)
				:
				(
					history.map
					(
						(card, index) => (<MoodCard key={index} mood={card.mood} comment={card.comment}/>)
					)
				)
			}
		</div>
	);
}

export default MoodForm;