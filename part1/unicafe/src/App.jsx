import { useState } from "react";

const Button = ({ onClick, text }) => {
  return (
    <>
      <button onClick={onClick}>{text}</button>
    </>
  );
};

const StatisticLine = ({ text, value }) => {
  return (
    <tr>
      <td>{text}</td>
      <td>{value}</td>
    </tr>
  );
};

const Statistics = ({ good, neutral, bad, total, avg }) => {
  return (
    <>
      <h1>statistics</h1>
      {total > 0 ? (
        <table>
          <tbody>
            <StatisticLine text={"good"} value={good} />
            <StatisticLine text={"neutral"} value={neutral} />
            <StatisticLine text={"bad"} value={bad} />
            <StatisticLine text={"total"} value={total} />
            <StatisticLine text={"average"} value={avg} />
          </tbody>
        </table>
      ) : (
        <p>No feedback given</p>
      )}
    </>
  );
};

const App = () => {
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);
  const [total, setTotal] = useState(0);
  const [avg, setAvg] = useState(0);

  const handleClick = (type) => {
    const nextGood = good + (type === "good" ? 1 : 0);
    const nextNeutral = neutral + (type === "neutral" ? 1 : 0);
    const nextBad = bad + (type === "bad" ? 1 : 0);

    const nextTotal = nextGood + nextNeutral + nextBad;
    const nextAvg = (nextGood - nextBad) / nextTotal;

    setGood(nextGood);
    setNeutral(nextNeutral);
    setBad(nextBad);
    setTotal(nextTotal);
    setAvg(nextAvg);
  };

  return (
    <div>
      <h1>give feedback</h1>
      <Button onClick={() => handleClick("good")} text={"good"} />
      <Button onClick={() => handleClick("neutral")} text={"neutral"} />
      <Button onClick={() => handleClick("bad")} text={"bad"} />

      <Statistics
        good={good}
        bad={bad}
        neutral={neutral}
        avg={avg}
        total={total}
      />
    </div>
  );
};

export default App;
