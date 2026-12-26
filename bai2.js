const scores = {
  math: 8,
  physics: 6.5,
  chemistry: 9,
  english: 5,
};

// 1. Duyệt object
for (const subject in scores) {
  console.log(`${subject}: ${scores[subject]}`);
}

// 2. Điểm trung bình
const values = Object.values(scores);
const average = values.reduce((sum, value) => sum + value, 0) / values.length;
console.log("Điểm trung bình:", average); // 7.125

// 3. Môn điểm cao nhất
function bestSubject(scores) {
  let best = null;
  for (const subject in scores) {
    if (best === null || scores[subject] > scores[best]) {
      best = subject;
    }
  }
  return best;
}

console.log(bestSubject(scores)); // chemistry