import { Router } from "express";
import { Auth as Controllers } from "../controllers/credentials.controllers";
import { CredentialsUseCases as UseCase } from "../../app/credentials.usecases";
import { CredentialsMongo as Repository } from "../repository/credentials.mongo";
import { VerifyJwtToken, schemaValidatorZod } from "../middleware";
import { createAuthZod, verifyAuthZod } from "../zod";

const authRouter = Router();

const MongoRepository = new Repository();

const AuhtUseCase = new UseCase(MongoRepository);

const {
  createCredentials,
  verifyCredentials,
  logInCredentials,
  signOffCredentials,
  generateExchangeToken,
  validateExchangeToken,
  getCredentials,
} = new Controllers(AuhtUseCase);

authRouter.post(
  "/credentials",
  schemaValidatorZod(createAuthZod),
  createCredentials
);

authRouter.post(
  "/credentials/log-in",
  schemaValidatorZod(createAuthZod),
  logInCredentials
);

authRouter.get(
  "/credentials/verify",
  VerifyJwtToken,
  schemaValidatorZod(verifyAuthZod, { object: "query" }),
  verifyCredentials
);

authRouter.get("/credentials", VerifyJwtToken, getCredentials);

authRouter.get("/credentials/verify-token", VerifyJwtToken, (req, res) => {
  res.status(200).json({
    code: 200,
    message: "Verified token",
  });
});

authRouter.get("/credentials/sign-off", VerifyJwtToken, signOffCredentials);

authRouter.get(
  "/authorize/internal-app/generate-exchange-token",
  generateExchangeToken
);

authRouter.get(
  "/authorize/internal-app/validate-exchange-token",
  validateExchangeToken
);

export { authRouter };
