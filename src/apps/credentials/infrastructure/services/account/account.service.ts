import { accountInstance as account } from "./account.instance";

interface ReturnAccount {
  name: string;
  image: string;
}

export const getAccountService = async (
  currentToken: string
): Promise<ReturnAccount | null> => {
  try {
    const res = await account.post(
      "/getAccount",
      { jwt: true },
      {
        headers: {
          Authorization: currentToken,
        },
      }
    );
    return res.data.account;
  } catch (error) {
    return null;
  }
};
