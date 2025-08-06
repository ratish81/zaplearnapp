import { socialAuthentication } from "@/state/auth/auth.slice";
import {
  exchangeCodeAsync,
  makeRedirectUri,
  ResponseType,
  useAuthRequest,
} from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import { useEffect, useState } from "react";
import { Alert } from "react-native";
import { useDispatch } from "react-redux";

// Clean up redirect browser
WebBrowser.maybeCompleteAuthSession();

// Azure AD app values
const CLIENT_ID = "4e287e99-cc97-450a-8fcc-0132efec2229";
const TENANT = "common";

// Redirect URI
const REDIRECT_URI = makeRedirectUri({ useProxy: true }) + "auth-select";

// Microsoft discovery endpoints
const discovery = {
  authorizationEndpoint: `https://login.microsoftonline.com/${TENANT}/oauth2/v2.0/authorize`,
  tokenEndpoint: `https://login.microsoftonline.com/${TENANT}/oauth2/v2.0/token`,
};

export const useMicrosoftSignIn = () => {
  const dispatch = useDispatch();
  const [isPending, setIsPending] = useState(false);

  const [request, response, promptAsync] = useAuthRequest(
    {
      clientId: CLIENT_ID,
      responseType: ResponseType.Code,
      scopes: ["openid", "profile", "email", "offline_access"],
      redirectUri: REDIRECT_URI, // zaplearn://auth-select
      usePKCE: true,
    },
    discovery
  );

  useEffect(() => {
    const handleResponse = async () => {
      if (response?.type === "success" && request) {
        try {
          setIsPending(true);

          const tokenResult = await exchangeCodeAsync(
            {
              clientId: CLIENT_ID,
              code: response.params.code,
              redirectUri: REDIRECT_URI,
              extraParams: {
                code_verifier: request.codeVerifier!,
              },
            },
            discovery
          );

          const idToken = tokenResult.idToken;

          // if (!idToken) {
          //   throw new Error("No ID token returned from Microsoft");
          // }

          // const provider = new OAuthProvider("microsoft.com");
          // const credential = provider.credential({
          //   idToken,
          // });

          // const auth = getAuth();

          // const userCred = await signInWithCredential(auth, credential);
          // const firebaseToken = await userCred.user.getIdToken();

          dispatch(
            socialAuthentication({ token: idToken, provider: "microsoft" })
          );
        } catch (err) {
          console.error("Microsoft Sign-In error", err);
          Alert.alert("Microsoft Sign-In Error", err?.toString());
        } finally {
          setIsPending(false);
        }
      }
    };

    handleResponse();
  }, [response]);

  return {
    isMicrosoftSignInPending: isPending,
    signInWithMicrosoft: () => promptAsync({ useProxy: true }),
    request,
  };
};
