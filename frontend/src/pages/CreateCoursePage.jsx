
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { ArrowLeftIcon } from "lucide-react";

const CreateCoursePage = () => {
  const [courseName, setCourseName] = useState("");
  const [instructorName, setInstructorName] = useState("");
  const [courseDuration, setCourseDuration] = useState("");
  const [courseFees, setCourseFees] = useState("");
  const [enrolledStudents, setEnrolledStudents] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!courseName || !instructorName || !courseDuration || !courseFees) {
      toast.error("All fields are required");
      return;
    }
    setLoading(true);
    try {
      await api.post("/courses", {
        courseName,
        instructorName,
        courseDuration,
        courseFees: Number(courseFees),
        enrolledStudents: Number(enrolledStudents),
      });
      toast.success("Course Created Successfully ");
      navigate("/");
    } catch (error) {
      toast.error("Failed to create course");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto"></div>
        <Link to="/" className="btn btn-ghost mb-6">
        <ArrowLeftIcon className="size-5" /> Back to Courses </Link>
        <div className="card bg-base-100">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-4">Create New Course</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="form-control mb-4"> </div>
            
              <input
                type="text"
                placeholder="Course Name"
                className="input input-bordered w-full"
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
                required
              />
 <input
                type="text"
                placeholder="Instructor Name"
                className="input input-bordered w-full"
                value={instructorName}
                onChange={(e) => setInstructorName(e.target.value)}
                required
              />

<input
 type="text"
placeholder="Course Duration (e.g. 3 Months)"
className="input input-bordered w-full"
value={courseDuration} onChange={(e) => setCourseDuration(e.target.value)}required />

 <input
 type="number"
 placeholder="Course Fees"
 className="input input-bordered w-full"
value={courseFees} onChange={(e) => setCourseFees(e.target.value)}required/>

<input
type="number"
placeholder="Enrolled Students"
className="input input-bordered w-full"
value={enrolledStudents}
onChange={(e) => setEnrolledStudents(e.target.value)}/>

<button 
type="submit"
className="btn btn-primary w-full" disabled={loading}>
{loading ? "Creating..." : "Create Course"}
</button>

</form>
</div> </div> </div> </div>
  );
};

export default CreateCoursePage;