export type RegisterResponse = {
  message: string;
  data: {
    id: number;
    name: string;
    email: string;
  };
};

export type LoginResponse = {
  message: string;
  data: {
    user: {
      id: number;
      name: string;
      email: string;
    };
    token: string;
  };
};
