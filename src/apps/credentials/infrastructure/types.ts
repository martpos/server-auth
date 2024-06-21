export interface JwtPayload {
  id: string;
  email: string;
  status: "active" | "pending" | "blocked";
  last_login: Date;
  blocked: boolean;
}
