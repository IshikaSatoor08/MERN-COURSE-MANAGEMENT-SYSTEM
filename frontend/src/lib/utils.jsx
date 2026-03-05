export function formatDate(date) {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
export function calculateTotalFees(courses) {
  return courses.reduce((total, course) => {
    return total + (course.courseFees * course.enrolledStudents);
  }, 0);
}