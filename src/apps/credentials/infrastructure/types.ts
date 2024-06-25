export interface JwtPayload {
  id: string;
  email: string;
  status: "verified" | "pending";
  blocked: boolean;
}
