
export interface Student {
  id: string;
  name: string;
}

export interface Comment {
  studentId: string;
  studentName: string;
  date: string;
  subject: string;
  comment: string;
  teacher: string;
}

export interface User extends Student {
  comments: Comment[];
}

export interface AuthUser {
  Username: string;
  Password: string;
  StudentID: string;
}
