const language = [
  "Python",
  "Java",
  "PHP",
  "JavaScript",
  "Go",
  "Rust",
  "C++",
  "Ruby",
  "Kotlin"
];

const dealy = 3000;

const generateData = async (lan, dealy) => {
  await new Promise((resolve) => setTimeout(resolve, Math.random() * dealy));
  return lan;
};

const getData = async () => {
  "use server";
  return language.map((lan) => generateData(lan, dealy));
};

export default getData;
