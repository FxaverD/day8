class Student {
  constructor(name, email, birthDate, score) {
    this.name = name;
    this.email = email;
    this.birthDate = new Date(birthDate);
    this.score = score;
  }

  getAge() {
    const today = new Date();
    let age = today.getFullYear() - this.birthDate.getFullYear();
    const m = today.getMonth() - this.birthDate.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < this.birthDate.getDate())) {
      age--;
    }
    return age;
  }
}

class StudentCalculator {
  constructor(students) {
    this.students = students;
  }

  calculate() {
    let scores = [];
    let ages = [];
    let scoreTotal = 0;
    let ageTotal = 0;

    for (let i = 0; i < this.students.length; i++) {
      const student = this.students[i];

      scores.push(student.score);
      ages.push(student.getAge());

      scoreTotal += student.score;
      ageTotal += student.getAge();
    }

    return {
      score: {
        highest: Math.max(...scores),
        lowest: Math.min(...scores),
        average: scoreTotal / this.students.length,
      },
      age: {
        highest: Math.max(...ages),
        lowest: Math.min(...ages),
        average: ageTotal / this.students.length,
      },
    };
  }
}

const students = [
  new Student("Akmal", "akmal@gmail.com", "2004-01-29", 98),
  new Student("Nova", "nova@gmail.com", "2001-09-14", 95),
  new Student("Ranny", "ranny@gmail.com", "1999-05-12", 90),
  new Student("Aditya", "aditya@gmail.com", "2000-06-23", 93),
];

const calculator = new StudentCalculator(students);
console.log(calculator.calculate());
