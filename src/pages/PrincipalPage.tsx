import CardCourse from "../components/CardCourse.tsx";
import CardUser from "../components/CardUser";
import { useCoursesData } from "../hooks/useCoursesData.ts";

const PrincipalPage = () => {
  const { data, loading, error } = useCoursesData();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!data) return null;

  return (
    <div className="px-4 md:px-12">
      <CardUser userData={data} />
      <CardCourse userData={data} />
    </div>
  );
};
export default PrincipalPage;
