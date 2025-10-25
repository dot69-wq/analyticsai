import { commonAxios } from "./CommonAxios";
import { GET } from "./ApiType";
import { AxiosError } from "axios";
import { redirectToLogin } from "./CommonRedirect";

type AxiosGetProps = {
  endPoint: string;
};

export const AxiosGet = async (props: AxiosGetProps) => {
  const { endPoint } = props;

  try {
    const res = await commonAxios({
      method: GET,
      url: endPoint,
    });
    return res;
  } catch (err) {
    const error = err as AxiosError;

    redirectToLogin(error);

    throw err;
  }
};


