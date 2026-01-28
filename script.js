//Activity: Create Classes
class Person {
    constructor(firstName, lastName, birthYear) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.birthYear = birthYear;
    }

    getFullName() {
        return `${this.firstName} ${this.lastName}`;
    }

    calculateAge(currentYear) {
        return currentYear - this.birthYear;
    }
}

let person1 = new Person("Rocks", "D Xebec", 1970);
let person2 = new Person("Gol", "D Roger", 1980);
console.log(person1.getFullName()); // Output: Rocks D Xebec
console.log(person2.getFullName()); // Output: Gol D Roger
console.log(person2.calculateAge(2026)); // Output: 46
console.log(person1.calculateAge(2026)); // Output: 56

class book {
    constructor(title, author, yearPublished) {
        this.title = title;
        this.author = author;
        this.yearPublished = yearPublished;
    } 

    getSummary() {
        return `${this.title} was written by ${this.author} in ${this.yearPublished}.`;
    }
}

let book1 = new book("Infinity War", "Stan Lee", 2018);
let book2 = new book("Endgame", "Stan Lee", 2019);
console.log(book1.getSummary()); // Output: Infinity War was written by Stan Lee in 2018.
console.log(book2.getSummary()); // Output: Endgame was written by Stan Lee in 2019.

class Ebook extends book {
    constructor(title, author, yearPublished, fileSize) {
        super(title, author, yearPublished);
        this.fileSize = fileSize;
    }
    download() {
        return `Downloading ${this.title} of size ${this.fileSize}MB.`;
    }
}

let ebook1 = new Ebook("Midnight Suns", "Howard Mackie" , 1992, 10);
let ebook2 = new Ebook("Fantastic Four", "Jack Kirby", 1995, 15);
console.log(ebook1.getSummary()); // Output: Midnight Suns was written by Howard Mackie in 1992.
console.log(ebook1.download()); // Output: Downloading Midnight Suns of size 10MB.
console.log(ebook2.getSummary()); // Output: Fantastic Four was written by Jack Kirby in 1995.
console.log(ebook2.download()); // Output: Downloading Fantastic Four of size 15MB.

//Additional Practice: Teacher and Student Classes
class student {
    constructor(name, grade, school) {
        this.name = name;
        this.grade = grade;
        this.school = school;
    }

    getDetails() {
        return `${this.name} is in grade ${this.grade} at ${this.school}.`;
    }

    updateGrade(newGrade) {
        this.grade = newGrade;
    }
}

let student1 = new student("Yuji Itadori", 10, "Tokyo Jujutsu High");
let student2 = new student("Megumi Fushiguro", 11, "Tokyo Jujutsu High");
console.log(student1.getDetails()); // Output: Yuji Itadori is in grade 10 at Tokyo Jujutsu High.
console.log(student2.getDetails()); // Output: Megumi Fushiguro is in grade 11 at Tokyo Jujutsu High.
student1.updateGrade(11);
console.log(student1.getDetails()); // Output: Yuji Itadori is in grade 11 at Tokyo Jujutsu High.

class teacher extends Person {
    constructor(firstName, lastName, birthYear, school, subject, yearsOfExperience) {
        super(firstName, lastName, birthYear);
        this.school = school;
        this.subject = subject;
        this.yearsOfExperience = yearsOfExperience;
    }

    getTeacherInfo() {
        return `${this.firstName} teaches ${this.subject} and has ${this.yearsOfExperience} years of experience.`;
    }
}
let teacher1 = new teacher("Sukuna", "Ryomen", 1026, "Tokyo Jujutsu High", "Cursed Energy", 1000);
console.log(teacher1.getTeacherInfo()); // Output: Sukuna teaches Cursed Energy and has 1000 years of experience.
let teacher2 = new teacher("Gojo", "Satoru", 1526, "Tokyo Jujutsu High", "Limitless", 500);
console.log(teacher2.getTeacherInfo()); // Output: Gojo teaches Limitless and has 500 years of experience.
