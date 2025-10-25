import { commonAxios } from "./CommonAxios";
import { PUT } from "./ApiType";
import { AxiosError } from "axios";
import { redirectToLogin } from "./CommonRedirect";

type AxiosPatchProps = {
  endPoint: string;
  payload: any;
};

export const AxiosPatch = async (props: AxiosPatchProps) => {
  const { endPoint, payload } = props;
  try {
    const res = await commonAxios({
      url: endPoint,
      method: PUT,
      data: payload,
    });
    return res;
  } catch (err) {
    const error = err as AxiosError;
        
    redirectToLogin(error);
    throw err;
  }
};
