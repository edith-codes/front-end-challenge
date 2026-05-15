import type { ApiResponse } from "../types/TypeApi";

export const getApiResponse = async (): Promise<ApiResponse> => {
  const url = new URL("https://besvc.capacitateparaelempleo.org/api/inscriptions/TestReport");
  const response = await fetch(url.toString());
  if (!response.ok) throw new Error("Error fetching inscriptions");
  console.log(response);
  return response.json();
}