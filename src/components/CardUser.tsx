import type { ApiResponse } from "../types/TypeApi.ts";
import avatar from "../assets/avatar.png";

const CardUser = ({ userData }: { userData: ApiResponse }) => {
  return (
    <>
      <div className="bg-[#f2f8f9] px-5 py-3.5">
        {userData.people.map((person) => (
          <div key={person.name} className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6">
            <div className="relative w-[119px] h-[119px]">
              <img src={avatar} alt="avatar" className="w-full h-full" />
              <span className="absolute inset-0 flex items-center justify-center text-6xl text-white font-light">
                {person.name.slice(0, 1)}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-gray-500">¡Hola!</p>
              <p className="text-[#1a7a7a] text-xl font-bold uppercase">
                {person.name} {person.lastName}
              </p>
              <p className="text-gray-500 text-sm">{userData.email}</p>
              <button className="bg-[#a3bf3e] text-white px-5 py-2 w-fit mt-2 rounded-sm">
                Editar
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
export default CardUser;
