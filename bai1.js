const student = {
  name: "An",
  age: 20,
  skills: ["HTML", "CSS", "JavaScript"],
  address: { city: "Hà Nội" },
};

// 1. In name và city
console.log(student.name, student.address.city);

// 2. Thêm email
student.email = "an@example.com";

// 3. Tăng tuổi
student.age += 1;

// 4. Xóa skills
delete student.skills;

// 5. In toàn bộ object
console.log(student);