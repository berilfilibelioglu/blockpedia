import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAll } from "../services/api";
import { useFetch } from "../hooks/useFetch";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { usePlayer } from "../context/PlayerContext";
import { shuffle } from "../utils/format";
import PageHeader from "../components/PageHeader";
import EntryImage from "../components/EntryImage";
import { ErrorBox, Loader } from "../components/StatusViews";

const XP_FOR_CORRECT = 5;

/** Builds one question: a random mob + 3 wrong answers, in random order */
function createRound(mobs) {
  const [answer, ...others] = shuffle(mobs);
  const options = shuffle([answer, ...others.slice(0, 3)]);
  return { answer, options };
}

/** Mini game: guess the mob from its black shadow. Uses the mobs list from the API. */
export default function QuizPage() {
  const { data: mobs, loading, error, reload } = useFetch((signal) => getAll("mobs", signal), []);
  const { addXp, showToast } = usePlayer();

  const [round, setRound] = useState(null);
  const [picked, setPicked] = useState(null); // id of the chosen option
  const [score, setScore] = useState({ correct: 0, total: 0, streak: 0 });
  const [bestStreak, setBestStreak] = useLocalStorage("bp.bestStreak", 0);

  const nextRound = useCallback(() => {
    if (!mobs || mobs.length < 4) return;
    setRound(createRound(mobs));
    setPicked(null);
  }, [mobs]);

  // First question as soon as the mobs are loaded
  useEffect(() => {
    nextRound();
  }, [nextRound]);

  function handleAnswer(option) {
    if (picked) return; // already answered
    setPicked(option.id);
    const isCorrect = option.id === round.answer.id;

    const streak = isCorrect ? score.streak + 1 : 0;
    setScore({ correct: score.correct + (isCorrect ? 1 : 0), total: score.total + 1, streak });

    if (isCorrect) {
      addXp(XP_FOR_CORRECT);
      if (streak > bestStreak) {
        setBestStreak(streak);
        if (streak >= 3) showToast(`New best streak: ${streak}!`, "🔥");
      }
    }
  }

  const answered = picked !== null;
  const wasCorrect = answered && picked === round?.answer.id;

  return (
    <>
      <PageHeader icon="❓" title="Who's that mob?" text="Look at the shadow and guess the mob. Every correct answer gives you XP." />

      {loading && <Loader text="Spawning mobs…" />}
      {error && <ErrorBox message={error} onRetry={reload} />}

      {round && (
        <div className="grid gap-6 md:grid-cols-[1fr_280px]">
          <section className="mc-panel p-5 sm:p-8">
            {/* The picture is a black shadow until the player answers */}
            <div className={`mc-slot mx-auto grid aspect-square max-w-xs place-items-center p-6 ${answered && !wasCorrect ? "shake" : ""}`}>
              <EntryImage
                key={round.answer.id}
                src={round.answer.image}
                alt={answered ? round.answer.name : "Mystery mob"}
                className={`h-full w-full transition duration-700 ${answered ? "" : "brightness-0"}`}
              />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {round.options.map((option) => {
                let style = "";
                if (answered && option.id === round.answer.id) style = "mc-btn-green";
                else if (answered && option.id === picked) style = "bg-redstone!";
                return (
                  <button
                    key={option.id}
                    onClick={() => handleAnswer(option)}
                    disabled={answered}
                    className={`mc-btn px-4 py-3 text-xl disabled:opacity-100 ${style}`}
                  >
                    {option.name}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 min-h-16 text-center" aria-live="polite">
              {answered && (
                <>
                  <p className="font-pixel text-2xl">
                    {wasCorrect ? `✔ Correct! +${XP_FOR_CORRECT} XP` : `✘ It was ${round.answer.name}`}
                  </p>
                  <div className="mt-3 flex flex-wrap justify-center gap-3">
                    <button onClick={nextRound} className="mc-btn mc-btn-green px-5 py-2 text-lg">Next mob ▶</button>
                    <Link to={`/mobs/${round.answer.id}`} className="mc-btn px-5 py-2 text-lg">Read about {round.answer.name}</Link>
                  </div>
                </>
              )}
            </div>
          </section>

          {/* Score board */}
          <aside className="mc-panel h-fit p-5">
            <h2 className="font-pixel text-2xl">Score</h2>
            <dl className="mt-3 space-y-2">
              <div className="mc-slot flex justify-between px-3 py-2"><dt>Correct</dt><dd className="font-pixel text-xl">{score.correct} / {score.total}</dd></div>
              <div className="mc-slot flex justify-between px-3 py-2"><dt>Streak</dt><dd className="font-pixel text-xl">🔥 {score.streak}</dd></div>
              <div className="mc-slot flex justify-between px-3 py-2"><dt>Best streak</dt><dd className="font-pixel text-xl">🏆 {bestStreak}</dd></div>
            </dl>
            {!answered && (
              <p className="mt-4 text-sm opacity-80">
                Hint: this mob is <b>{round.answer.behavior?.toLowerCase() || "mysterious"}</b>.
              </p>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
