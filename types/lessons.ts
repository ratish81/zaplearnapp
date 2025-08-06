export interface HomeLessonVideo {
  id: number;
  title: string;
  course_id: number;
  section_id: number;
  link: string;
  video: string;
  video_thumbnail: string;
  watched: boolean;
  comments_count: number;
  user_comments_count: number;
  likes_count: number;
  is_liked: boolean;
  type: string;
  categories: string[];
  author_name: string;
  author_avatar: string;
  author_bio: string;
  isVisible?: boolean;
}

export interface LessonComment {
  comment_id: string | number;
  author_name: string;
  author_email: string;
  author_avatar: string;
  content: string;
  likes: number | string;
  time_ago: string;
  date: string;
  is_current_user: boolean;
  is_liked: boolean;
}

export interface CourseLesson {
  id: number;
  title: string;
  course_id: number;
  section_id: number;
  link: string;
  video: string;
  video_thumbnail: string;
  watched: boolean;
  comments_count: number;
  user_comments_count: number;
  likes_count: number;
  is_liked: boolean;
  type: string;
  categories: string[];
  author_name: string;
  author_avatar: string;
  author_bio: string;
  quiz_questions: any[];
  isVisible?: boolean;
}

export interface choice {
  id: string;
  choice: string;
  choice_type: string;
  correct: boolean;
  marker: string;
  question_id: string;
  type: string;
}
export interface LessonQuizQuestion {
  choices: choice[];
  clarifications: string;
  clarifications_enabled: string;
  comment_status: string;
  content: string;
  date_gmt: string;
  description_enabled: string;
  id: number;
  image: {
    enabled: string;
    id: string;
    size: string;
    src: string;
  };
  menu_order: number;
  modified_gmt: string;
  multi_choices: string;
  name: string;
  parent: number;
  parent_id: number;
  password: string;
  ping_status: string;
  points: number;
  question: string;
  question_type: string;
  title: string;
  type: string;
  video_enabled: string;
  video_src: string;
}

export interface quizScore {
  status: number;
  message: string;
  quiz_id: number;
  attempt_id: string;
  score_percent: number;
  passed: boolean;
  results: [
    {
      question_id: number;
      question_title: string;
      user_answer: string[];
      correct_answer: string[];
      is_correct: boolean;
    },
    {
      question_id: number;
      question_title: string;
      user_answer: string[];
      correct_answer: string[];
      is_correct: boolean;
    }
  ];
}
