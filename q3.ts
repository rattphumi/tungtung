import { time } from "console";
import { run } from "node:test";

/* define interface for Runner objects */
interface Runner {
  name: string;
  time: number;
}

/* assign interface/type to the function definition properly */
const q3 = (runners: Runner[]): Runner[] => {
  const x =runners.length;
  let sum = 0;
  for(let i = 0;i < x;i++){
    sum += runners[i].time;
  }
  const sumtime = sum/x
  return runners.filter(runners => runners.time <= sumtime)
};

//test cases
const input1 = [
  { name: "Bobby", time: 45 },
  { name: "Robert", time: 55 },
  { name: "Wilson", time: 120 },
];

console.log(q3(input1));

export default q3;
