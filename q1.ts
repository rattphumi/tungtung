/* define interface for Hero objects */
interface Hero {
  name: string;
  hp: number;
  luckyHp?: boolean;
}

/* assign interface/type to the function definition properly */
const q1 = (hero:Hero) => {
  hero.hp += 10;
  hero.hp = hero.hp >100 ? hero.hp = 100 : hero.hp;
  hero.luckyHp = hero.hp%8 === 0 ? true : false;
  return hero;
};

//test cases
const input1 = { name: "Batman", hp: 78 };
const input2 = { name: "Superman", hp: 95 };

console.log(q1(input1));
console.log(q1(input2));

export default q1;
