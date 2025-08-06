export interface MyAssessment {
  course_id: number;
  title: string;
  excerpt: string;
  thumbnail: string;
  is_enrolled: boolean;
  quiz: {
    quiz_id: number;
    quiz_title: string;
    description: string;
    quiz_link: string;
  };
}
