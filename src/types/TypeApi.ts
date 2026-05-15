export interface ApiResponse {
  email: string;
  people: People[];
  inscriptions:  Inscriptions[];
}

export interface People {
  name: string;
  lastName: string;
}
export interface Inscriptions {
  courseId: number;
  inscripcionDate: string;
  certificationDate: string;
  advance: number;
  scoreCourse: number;
  folioCertificate: string;
  anyTest: boolean;
  course: Course;
  sector: Sector;
}

export interface Course {
  name: string;
  imageUrl: string;
}

export interface Sector {
  id: number;
  name: string;
  colorTheme: string;
}
