import type { ApiResponse } from "../types/TypeApi.ts";

const CardCourse = ({ userData }: { userData: ApiResponse }) => {
  return (
    <div className="flex flex-col gap-2 flex-1">
      {userData.inscriptions.map((courses) => (
        <div
          key={courses.courseId}
          className="flex flex-row gap-6 py-6 border-b border-gray-100"
        >
          <div className="transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
            <img
              src={courses.course.imageUrl}
              alt={courses.course.name}
              className="w-[80px] h-[80px] md:w-[120px] md:h-[120px] rounded-full object-cover border-4 border-gray-100 shadow cursor-pointer"
            />
          </div>
          <div className="flex flex-col flex-1">
            <h3 className="text-[#19AAA3] text-xl md:text-3xl">
              {courses.course.name}
            </h3>
            <strong
              className="text-[#19AAA3] text-lg md:text-2xl font-norma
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
