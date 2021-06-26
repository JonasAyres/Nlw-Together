import UserModel from "../UserModel";

type AuthContextModel = {
    user: UserModel | undefined;
    signInWithGoogle: () => Promise<void>;
};

export default AuthContextModel;