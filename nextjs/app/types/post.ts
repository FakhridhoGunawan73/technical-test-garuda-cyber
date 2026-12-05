// Mendefinisikan struktur data seorang pengguna.
export type User = {
  id: number;
  name: string;
  email: string;
};

// Mendefinisikan struktur data sebuah Post.
export type Post = {
  id: number;
  user_id: number;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
  user: User;
};

// Mendefinisikan struktur respons pagination dari Laravel.
export type PostResponse = {
  message: string;
  data: {
    current_page: number;
    data: Post[];
    last_page: number;
    per_page: number;
    total: number;
    next_page_url: string | null;
    prev_page_url: string | null;
  };
};

// Mendefinisikan struktur respons detail Post dari Laravel.
export type PostDetailResponse = {
  message: string;
  data: Post & {
    user: User;
  };
};
