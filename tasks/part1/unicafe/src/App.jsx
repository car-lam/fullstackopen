import { useState } from "react";

const Button = ({ text, value, setValue }) => {
  return <button onClick={() => setValue(value + 1)}>{text}</button>;
};

const StatisticLine = (props) => {
  return (
    <p>
      {props.text} {props.value}{" "}
    </p>
  );
};

const Statistics = ({ good, neutral, bad, all }) => {
  if (all === 0) {
    return <p>No feedback given</p>;
  }

  const average = (good - bad) / all;
  const positive = (good / all) * 100;

  return (
    <>
      <h1>statistics</h1>
      <StatisticLine text="good" value={good} />
      <StatisticLine text="neutral" value={neutral} />
      <StatisticLine text="bad" value={bad} />
      <StatisticLine text="all" value={all} />
      <StatisticLine text="average" value={average} />
      <StatisticLine text="positive" value={positive} />
    </>
  );
};

const App = () => {
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);
  const all = good + neutral + bad;

  return (
    <div>
      <h1>give feedback</h1>
      <Button text="good" value={good} setValue={setGood} />
      <Button text="neutral" value={neutral} setValue={setNeutral} />
      <Button text="bad" value={bad} setValue={setBad} />

      <Statistics good={good} neutral={neutral} bad={bad} all={all} />
    </div>
  );
};

export default App;
