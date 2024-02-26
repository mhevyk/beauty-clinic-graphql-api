import { Post, PostCategory, User, UserRole } from "./schema.graphql";

const adminRole: UserRole = {
  id: "1",
  name: "ADMIN",
};

// TODO: replace mock data with actual data
const mockUser: User = {
  id: "1",
  name: "John Doe",
  posts: [],
  role: adminRole,
};

const mockCategory1: PostCategory = {
  id: "1",
  name: "Daily routine",
};

const mockCategory2: PostCategory = {
  id: "1",
  name: "Herbs and Minerals",
};

export const categories = [mockCategory1, mockCategory2];

const comment: any = {
  id: "1",
  user_id: "1",
  content: "Content",
};

export const mockPosts: Post[] = [
  {
    id: "1",
    title: "First Post",
    subtitle: "Subtitle for First Post",
    content: "Content of the first post",
    image_url: "https://example.com/image1.jpg",
    estimated_read_time: "10 mins",
    created_at: new Date("2024-02-25"),
    views_count: 0,
    likes_count: 0,
    comments: [comment, comment, comment],
    author: mockUser,
    categories: [mockCategory1, mockCategory2],
  },
  {
    id: "2",
    title: "Second Post",
    subtitle: "Subtitle for Second Post",
    content: "Content of the second post",
    image_url: "https://example.com/image2.jpg",
    estimated_read_time: "8 mins",
    created_at: new Date("2024-02-24"),
    views_count: 80,
    likes_count: 15,
    comments: [],
    author: mockUser,
    categories: [],
  },
  {
    id: "3",
    title: "Third Post",
    subtitle: "Subtitle for Third Post",
    content: "Content of the third post",
    image_url: "https://example.com/image3.jpg",
    estimated_read_time: "12 mins",
    created_at: new Date("2024-02-23"),
    views_count: 120,
    likes_count: 25,
    comments: [],
    author: mockUser,
    categories: [mockCategory1],
  },
];
