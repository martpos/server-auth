interface MartApp {
  name: string;
  domain: string;
  mart_client_id: string;
  mart_secret_key: string;
  state: {
    private: string;
    public: string;
  };
}

export const mart_apps: MartApp[] = [
  {
    name: "Mart Pos",
    domain: "http://localhost:3001",
    mart_client_id: "65372b33ff4b4e97863da1638ee2db01",
    mart_secret_key: "mart_pos_65372b33ff4b4e97863da1638ee2db01",
    state: {
      private: "8fb0cee03e52c40c7716706718992287ed3f2c66a832ab521c1a618483f7d1",
      public: "60da188571dda41e24219d4079df145331ba099c9dd967d7c6e5c3d97ae972",
    },
  },
];
