import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import "./Leaderboard.css";

const sampleUsers = [
  { id: 1, name: "Alex Morgan", role: "Full Stack Developer", xp: 5240, avatar: "AM" },
  { id: 2, name: "Sara Khan", role: "DSA Learner", xp: 4910, avatar: "SK" },
  { id: 3, name: "Rohit Verma", role: "Frontend Developer", xp: 4675, avatar: "RV" },
  { id: 4, name: "Meera Sharma", role: "UI Developer", xp: 4210, avatar: "MS" },
  { id: 5, name: "Karan Patel", role: "JavaScript Learner", xp: 3890, avatar: "KP" }
];

export default function Leaderboard({ users = sampleUsers, currentUserName = "" }) {
  const myXp = useSelector((state) => state.learning?.xp ?? 0);
  const sortedUsers = useMemo(
    () => [...users].sort((a, b) => Number(b.xp) - Number(a.xp)),
    [users]
  );
  const myRank = currentUserName
    ? sortedUsers.findIndex((person) => person.name.toLowerCase() === currentUserName.toLowerCase()) + 1
    : 0;

  return (
    <section className="lx-leaderboard">
      <div className="lx-leaderboard-heading">
        <div><span className="lx-eyebrow">LEVELIX COMMUNITY</span><h2>Leaderboard</h2><p>Learn consistently. Grow together.</p></div>
        <span className="lx-leaderboard-trophy">🏆</span>
      </div>
      {currentUserName && <div className="lx-my-rank"><span>Your XP: <strong>{myXp.toLocaleString()} XP</strong></span><span>Your rank: <strong>{myRank || "Not listed"}</strong></span></div>}
      <div className="lx-leaderboard-list">
        {sortedUsers.length ? sortedUsers.map((person, index) => (
          <article className={`lx-leader-row ${index < 3 ? "lx-top-rank" : ""}`} key={person.id ?? person.name}>
            <span className={`lx-rank-number rank-${index + 1}`}>{index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `#${index + 1}`}</span>
            <span className="lx-leader-avatar">{person.avatar || person.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</span>
            <div className="lx-leader-person"><strong>{person.name}</strong><span>{person.role || "Levelix Learner"}</span></div>
            <strong className="lx-leader-xp">{Number(person.xp).toLocaleString()} XP</strong>
          </article>
        )) : <p className="lx-leader-empty">No learners on the leaderboard yet.</p>}
      </div>
    </section>
  );
}
