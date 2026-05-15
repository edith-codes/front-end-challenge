import type { ApiResponse } from "../types/TypeApi.ts";

const CardCourse = ({ userData }: { userData: ApiResponse }) => {
  return (
    <div className="flex flex-col gap-2 flex-1">
      {userData.inscriptions.map((courses) => (
        <div
          key={courses.courseId}
          className="flex flex-row gap-6 py-6 border-b border-gray-100"
        >
          <div>
            <img
              src={courses.course.imageUrl}
              alt={courses.course.name}
              className="w-[120px] h-[120px] rounded-full object-cover border-4 border-gray-100 shadow hover:-translate-y-1.5"
            />
          </div>
          <div className="flex flex-col flex-1">
            <h3 className="text-[#19AAA3] text-3xl">{courses.course.name}</h3>
            <strong
              className="text-[#19AAA3] text-2xl font-normal
"
            >
              {courses.advance}%
            </strong>
            <div className="w-full bg-gray-200 rounded-full h-1">
              <div
                className="bg-[#1a7a7a] h-1 rounded-full"
                style={{ width: `${courses.advance}%` }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
export default CardCourse;
