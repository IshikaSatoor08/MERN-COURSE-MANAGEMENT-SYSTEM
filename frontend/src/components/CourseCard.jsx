import { Link, useLocation } from "react-router-dom";
import { BookOpen, UserCircle, Edit2, Trash2 } from "lucide-react";
import { formatDate } from "../lib/utils";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { useState } from "react";

const CourseCard = ({ course, setCourses }) => {
  const [showModal, setShowModal] = useState(false);
  const location = useLocation();

  const isActive =
    location.pathname === `/course/${course._id}`;

  const handleDelete = async () => {
    try {
      await api.delete(`/courses/${course._id}`);
      setCourses((prev) =>
        prev.filter((c) => c._id !== course._id)
      );
      toast.success("Course deleted successfully");
    } catch {
      toast.error("Failed to delete course");
    } finally {
      setShowModal(false);
    }
  };

  return (
    <>
     
      <Link
        to={`/course/${course._id}`}
        className={`relative block rounded-xl bg-base-100 p-4 border transition-all duration-200
        ${
          isActive
            ? "border-primary shadow-lg"
            : "border-base-300"
        } hover:border-primary hover:shadow-xl`}
      >
   
        <div className="flex justify-between items-start">
          <p className="text-xs text-base-content/60 truncate">
            {course._id}
          </p>

          <span className="badge badge-secondary">
            ₹{course.courseFees}
          </span>
        </div>

        
        <div className="mt-4 space-y-2">
         
          <div className="flex items-center gap-2">
            <BookOpen className="size-4 text-primary" />
            <p className="font-medium text-base-content line-clamp-1">
              {course.courseName}
            </p>
          </div>

       
          <div className="flex items-center gap-2 text-base-content/70">
            <UserCircle className="size-4 text-primary" />
            <p className="text-sm line-clamp-1">
              {course.instructorName}
            </p>
          </div>

       
          <p className="text-sm text-base-content/70">
            Duration: {course.courseDuration}
          </p>

         
          <p className="text-sm text-base-content/70">
            Enrolled: {course.enrolledStudents}
          </p>
        </div>

        
        <div className="mt-6 flex justify-between items-center">
          <span className="text-xs text-base-content/60">
            {formatDate(new Date(course.createdAt))}
          </span>

          <div className="flex items-center gap-4">
     
            <div className="tooltip tooltip-warning" data-tip="Edit course">
              <Edit2 className="size-4 text-warning hover:scale-110 transition" />
            </div>


            <div className="tooltip tooltip-error" data-tip="Delete course">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setShowModal(true);
                }}
                className="text-error hover:scale-110 transition"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </Link>

     
      {showModal && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg text-error flex items-center gap-2">
              <Trash2 className="size-5" />
              Delete Course
            </h3>

            <p className="py-4 text-base-content/70">
              Are you sure you want to delete
              <span className="font-semibold text-base-content">
                {" "}
                “{course.courseName}”
              </span>
              ? <br />
              This action cannot be undone.
            </p>

            <div className="modal-action">
              <button
                className="btn btn-ghost"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>

              <button
                className="btn btn-error flex items-center gap-2"
                onClick={handleDelete}
              >
                <Trash2 className="size-4" />
                Delete
              </button>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
};

export default CourseCard;