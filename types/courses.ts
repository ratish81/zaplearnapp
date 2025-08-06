export interface CourseDetails {
  status: number;
  course_id: number;
  course_name: string;
  course_thumbnail: string;
  course_video: string;
  author: {
    name: string;
    bio: string;
    avatar: string;
  };
  categories: string[];
  rating: number;
  likes: number;
  reviews_count: number;
  learners: string;
  enrolled: boolean;
  course_content: string;
  estimated_time: string;
}

export interface MyLearningCourse {
  course_id: number;
  title: string;
  excerpt: string;
  thumbnail: string;
  progress: number;
}

export interface TrendingCourse {
  id: number;
  title: string;
  thumbnail: string;
  enrolled: string | null;
  link: string;
}

export interface CourseReview {
  author_name: string;
  author_avatar: string;
  feedback: string;
  rating: number | string;
  time_ago: string;
  likes: number;
}

export interface Course {
  id: number;
  date_created: string;
  date_created_gmt: string;
  date_updated: string;
  date_updated_gmt: string;
  menu_order: number;
  title: {
    rendered: string;
  };
  slug: string;
  post_type: string;
  permalink: string;
  status: string;
  featured_media: 563;
  comment_status: string;
  ping_status: string;
  content: {
    rendered: string;
    protected: false;
  };
  excerpt: {
    rendered: string;
    protected: false;
  };
  catalog_visibility: string;
  categories: number[];
  tags: number[];
  difficulties: string[];
  tracks: [];
  instructors: number[];
  audio_embed: string;
  video_embed: string;
  video_tile: boolean;
  capacity_enabled: boolean;
  capacity_limit: number;
  capacity_message: {
    rendered: string;
  };
  prerequisite: number;
  prerequisite_track: number;
  length: {
    rendered: string;
  };
  restricted_message: {
    rendered: string;
  };
  access_opens_date: string;
  access_closes_date: string;
  access_opens_message: {
    rendered: string;
  };
  access_closes_message: {
    rendered: string;
  };
  enrollment_opens_date: string;
  enrollment_closes_date: string;
  enrollment_opens_message: {
    rendered: string;
  };
  enrollment_closes_message: {
    rendered: string;
  };
  sales_page_type: string;
  meta: any[];
  _links: {
    self: [
      {
        href: string;
        targetHints: {
          allow: ["GET"];
        };
      }
    ];
    collection: [
      {
        href: string;
      }
    ];
    content: [
      {
        href: string;
      }
    ];
    access_plans: [
      {
        href: string;
      }
    ];
    enrollments: [
      {
        href: string;
      }
    ];
    instructors: [
      {
        href: string;
      }
    ];
    students: [
      {
        href: string;
      }
    ];
    "wp:featuredmedia": [
      {
        href: string;
      }
    ];
    curies: [
      {
        name: string;
        href: string;
        templated: boolean;
      }
    ];
  };
}
