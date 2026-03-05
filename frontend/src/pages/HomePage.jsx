import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import CourseCard from "../components/CourseCard";
import CourseNotFound from "../components/CourseNotFound";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { calculateTotalFees } from "../lib/utils";

const HomePage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [instructor, setInstructor] = useState("");

  
  const fetchCourses = async () => {
    try {
      const res = await api.get("/courses", {
        params: {
          search,
          instructor,
        },
      });

      setCourses(res.data);
    } catch (error) {
      console.error("Error fetching courses", error);
      toast.error("Failed to load courses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const totalFees = calculateTotalFees(courses);

  return (
    <div className="min-h-screen bg-pink-100">
      <Navbar />

      <div className="max-w-7xl mx-auto p-4 mt-6">

      
        <div className="bg-base-100 p-4 rounded-lg shadow mb-6">
          <div className="flex flex-wrap gap-4 items-center">

            <input
              type="text"
              placeholder="Search by Course Name"
              className="input input-bordered"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <input
              type="text"
              placeholder="Filter by Instructor"
              className="input input-bordered"
              value={instructor}
              onChange={(e) => setInstructor(e.target.value)}
            />

            <button
              className="btn btn-primary"
              onClick={fetchCourses}
            >
              Apply
            </button>

            <button
              className="btn btn-primary"
              onClick={() => {
                setSearch("");
                setInstructor("");
                fetchCourses();
              }}
            >
              Reset
            </button>

          </div>
        </div>

        
        <div className="bg-primary text-white p-4 rounded-lg mb-6">
          <h2 className="text-lg font-bold">
            Total Fees Collected: ₹{totalFees}
          </h2>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="text-center text-primary py-10">
            Loading courses...
          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && courses.length === 0 && (
          <CourseNotFound />
        )}

        {/* COURSE GRID */}
        {courses.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <CourseCard
                key={course._id}
                course={course}
                setCourses={setCourses}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default HomePage;