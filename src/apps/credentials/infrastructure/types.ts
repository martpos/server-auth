export interface JwtPayload {
  id: string;
  email: string;
  status: "active" | "pending";
  blocked: boolean;
}
