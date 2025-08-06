import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { Alert } from "react-native";

import { auth } from "@/config/firebase-config";
import { socialAuthentication } from "@/state/auth/auth.slice";
import {
  AppleAuthProvider,
  getAuth,
  OAuthProvider,
  signInWithCredential,
  signInWithRedirect,
} from "@react-native-firebase/auth";
import * as AppleAuthentication from "expo-apple-authentication";
import {
  GoogleAuthProvider,
  signInWithCredential as signInWithCredentialFirebase,
} from "firebase/auth";

export const configureGoogleSignIn = () => {
  GoogleSignin.configure({
    webClientId:
      "122571896037-67fk35q6brhfa8c0f3ne2usign42ul4r.apps.googleusercontent.com",
  });
};

export const signInWithMicrosoft = async (
  dispatch: any,
  setIsPending: (v: boolean) => void
) => {
  try {
    const provider = new OAuthProvider("microsoft.com");
    provider.addScope("offline_access");
    provider.setCustomParameters({
      prompt: "consent",
      tenant: "common",
    });

    setIsPending(true);
    const res = await signInWithRedirect(getAuth(), provider);

    const token = (await res.user?.getIdToken()) || "";

    if (!token) throw new Error("No Firebase token");

    dispatch(socialAuthentication({ token }));
  } catch (error) {
    Alert.alert("Microsoft Sign-In error", error?.toString());
  } finally {
    setIsPending(false);
  }
};

export const signInWithGoogle = async (
  dispatch: any,
  setIsPending: (v: boolean) => void
) => {
  try {
    await GoogleSignin.signOut();
    const userCreds = await GoogleSignin.signIn();
    const credential = GoogleAuthProvider.credential(userCreds.data?.idToken);

    if (!credential) {
      throw new Error("No Firebase credential");
    }
    setIsPending(true);
    const user = await signInWithCredentialFirebase(auth, credential);
    const token = (await user.user?.getIdToken()) || "";

    if (!token) {
      throw new Error("No Firebase token");
    }
    // @ts-ignore
    dispatch(socialAuthentication({ token }));
  } catch (error) {
    Alert.alert("Google Sign-In error", error?.toString());
  } finally {
    setIsPending(false);
  }
};

export const signInWithApple = async (
  dispatch: any,
  setIsPending: (v: boolean) => void
) => {
  try {
    const credential = await AppleAuthentication.signInAsync({
      requestedScopes: [
        AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
        AppleAuthentication.AppleAuthenticationScope.EMAIL,
      ],
    });

    const firebaseCredential = AppleAuthProvider.credential(
      credential.identityToken || "",
      credential.authorizationCode || ""
    );

    if (!firebaseCredential) throw new Error("No Firebase credential");

    setIsPending(true);
    const res = await signInWithCredential(getAuth(), firebaseCredential);
    const token = await res.user?.getIdToken();

    if (!token) throw new Error("No Firebase token");

    dispatch(socialAuthentication({ token }));
  } catch (error) {
    console.log("====================================");
    console.log(error);
    console.log("====================================");
    Alert.alert("Apple Sign-In error", error?.toString());
  } finally {
    setIsPending(false);
  }
};
