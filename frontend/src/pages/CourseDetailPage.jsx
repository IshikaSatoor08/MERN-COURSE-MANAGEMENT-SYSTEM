import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { LoaderIcon, Trash2Icon, ArrowLeftIcon } from "lucide-react";

const CourseDetailPage = () => {
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  // FETCH COURSE
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await api.get(`/courses/${id}`);
        setCourse(res.data);
      } catch (error) {
        console.error("Error fetching course", error);
        toast.error("Failed to fetch the course");
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  // DELETE COURSE
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this course?"))
      return;

    try {
      await api.delete(`/courses/${id}`);
      toast.success("Course deleted successfully");
      navigate("/");
    } catch (error) {
      console.error("Error deleting course", error);
      toast.error("Failed to delete course");
    }
  };

  // UPDATE COURSE
  const handleSave = async () => {
    if (!course.courseName.trim() || !course.instructorName.trim()) {
      toast.error("Please fill all required fields");
      return;
    }

    setSaving(true);

    try {
      await api.put(`/courses/${id}`, {
        courseName: course.courseName,
        instructorName: course.instructorName,
        courseDuration: course.courseDuration,
        courseFees: Number(course.courseFees),
        enrolledStudents: Number(course.enrolledStudents),
      });

      toast.success("Course updated successfully");
      navigate("/");
    } catch (error) {
      console.error("Error updating course", error);
      toast.error("Failed to update course");
    } finally {
      setSaving(false);
    }
  };

  // LOADER
  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spin size-10" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">

          {/* HEADER */}
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="btn btn-ghost">
              <ArrowLeftIcon className="h-5 w-5" />
              Back to Courses
            </Link>

            <button
              onClick={handleDelete}
              className="btn btn-error btn-outline"
            >
              <Trash2Icon className="h-5 w-5" />
              Delete Course
            </button>
          </div>

          {/* FORM CARD */}
          <div className="card bg-base-100 shadow-lg">
            <div className="card-body">

              {/* COURSE NAME */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Course Name</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered"
                  value={course.courseName}
                  onChange={(e) =>
                    setCourse({
                      ...course,
                      courseName: e.target.value,
                    })
                  }
                />
              </div>

              {/* INSTRUCTOR */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Instructor</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered"
                  value={course.instructorName}
                  onChange={(e) =>
                    setCourse({
                      ...course,
                      instructorName: e.target.value,
                    })
                  }
                />
              </div>

              {/* DURATION */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Duration</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered"
                  value={course.courseDuration}
                  onChange={(e) =>
                    setCourse({
                      ...course,
                      courseDuration: e.target.value,
                    })
                  }
                />
              </div>

              {/* FEES */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Fees</span>
                </label>
                <input
                  type="number"
                  className="input input-bordered"
                  value={course.courseFees}
                  onChange={(e) =>
                    setCourse({
                      ...course,
                      courseFees: e.target.value,
                    })
                  }
                />
              </div>

              {/* ENROLLED STUDENTS */}
              <div className="form-control mb-6">
                <label className="label">
                  <span className="label-text">
                    Enrolled Students
                  </span>
                </label>
                <input
                  type="number"
                  className="input input-bordered"
                  value={course.enrolledStudents}
                  onChange={(e) =>
                    setCourse({
                      ...course,
                      enrolledStudents: e.target.value,
                    })
                  }
                />
              </div>

              
              <div className="card-actions justify-end">
                <button
                  className="btn btn-primary"
                  disabled={saving}
                  onClick={handleSave}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;