import auth from '@react-native-firebase/auth';
import {appleAuth} from '@invertase/react-native-apple-authentication';
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';

// ********************************* GOOGLE LOGIN ******************************
export const googleConfiguration = () => {
  GoogleSignin.configure({
    offlineAccess: true,
    webClientId:
      '482706333522-0en621i3hpafdoakbila883vnknig667.apps.googleusercontent.com',
    iosClientId:
      '482706333522-7hu80kk0e5uhia5u2v9po7qprfo90ler.apps.googleusercontent.com',
  });
};

export const googleLogin = async callback => {
  // If user already login with then first logout the user.
  await GoogleSignin.signOut();

  try {
    await GoogleSignin.hasPlayServices();
    const userInfo = await GoogleSignin.signIn();
    const googleCredential = auth.GoogleAuthProvider.credential(
      userInfo?.idToken,
    );
    const firebaseToken = await getUserAccessToken(googleCredential);
    callback(firebaseToken);
  } catch (error) {
    if (error.code === statusCodes.SIGN_IN_CANCELLED) {
      console.log('google error SIGN_IN_CANCELLED', JSON.stringify(error));
      //reject(error);
      // user cancelled the login flow
    } else if (error.code === statusCodes.IN_PROGRESS) {
      console.log('google error IN_PROGRESS', JSON.stringify(error));
      // reject(error);
      // operation (e.g. sign in) is in progress already
    } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
      console.log(
        'google error PLAY_SERVICES_NOT_AVAILABLE',
        JSON.stringify(error),
      );
      // reject(error);
      // play services not available or outdated
    } else {
      console.log('google error', JSON.stringify(error));
      // reject(error);
      // some other error happened
    }
  }
};
// ********************************* APPLE LOGIN ******************************

export const appleLogin = async callback => {
  const appleAuthRequestResponse = await appleAuth.performRequest({
    requestedOperation: appleAuth.Operation.LOGIN,
    requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
  });

  // Ensure Apple returned a user identityToken
  if (!appleAuthRequestResponse.identityToken) {
    throw new Error('Apple Sign-In failed - no identify token returned');
  }

  // Create a Firebase credential from the response
  const {identityToken, nonce} = appleAuthRequestResponse;
  const appleCredential = auth.AppleAuthProvider.credential(
    identityToken,
    nonce,
  );

  const firebaseToken = await getUserAccessToken(appleCredential);
  callback(firebaseToken);
  // Sign the user in with the credential
};

const getUserAccessToken = credential => {
  return new Promise((resolve, reject) => {
    auth()
      .signInWithCredential(credential)
      .then(user => {
        auth()
          .currentUser?.getIdToken()
          .then(token => resolve(token))
          .catch(error => reject(error));
      })
      .catch(error => reject(error));
  });
};
