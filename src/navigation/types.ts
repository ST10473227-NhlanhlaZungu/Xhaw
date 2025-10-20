export type Course = {
  id: number;
  title: string;
  duration: string;
  price: number;
  overview: string;
  outcomes: string[];
  schedule: string;
};

export type RootStackParamList = {
  Home: undefined;
  CourseDetail: { course: Course };
  Quote: undefined;
  Discounts: undefined;
};