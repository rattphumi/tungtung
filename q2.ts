/* assign interface/type to the function definition properly */
const q2 = (m, n) => {
  let sum = 0;
  for (m;m <= n;m++){
    if(m %2 !== 0){
      sum += m;
    }
  }
  return sum;
};

//test cases
console.log(q2(1, 5));
console.log(q2(10, 20));

export default q2;
