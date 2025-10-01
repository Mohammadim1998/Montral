import React from "react";
import {
  GoogleLogin,
  GoogleOAuthProvider,
  useGoogleLogin,
} from "@react-oauth/google";
import { useDispatch } from "react-redux";
import { GoogleLoginRegisterOAuthAction } from '../../../redux/User/UserAction'
const GoogleLoginRegisterComp = () => {
  const dispatch = useDispatch();

  const onSuccess = (credentialResponse) => {
    const ReqBody = {
      JWT_Token: credentialResponse.credential,
    };
    console.log(credentialResponse)

    console.log(ReqBody);

    dispatch(GoogleLoginRegisterOAuthAction(ReqBody));
  };

  const onError = () => { };

  return (
    <div className="MoriGoogleLogin w-full">
      <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GoogleClientID}>
        <GoogleLogin
          theme={"filled_black"}
          type="standard"
          logo_alignment="center"
          size={"large"}
          text={"signin_with"}
          shape={"circle"}
          // width={"40px"}
          useOneTap={true}
          onSuccess={onSuccess}
          onError={onError}
        />
      </GoogleOAuthProvider>
    </div>
  );
};

export default GoogleLoginRegisterComp;
