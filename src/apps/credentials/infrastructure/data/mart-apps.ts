interface MartApp {
  name: string;
  domain: string;
  mart_client_id: string;
  mart_secret_key: string;
}

export const mart_apps: MartApp[] = [
  {
    name: "Mart Pos",
    domain: "http://localhost:3001",
    mart_client_id: "65372b33ff4b4e97863da1638ee2db01",
    mart_secret_key: "mart_pos_65372b33ff4b4e97863da1638ee2db01",
  },
];
