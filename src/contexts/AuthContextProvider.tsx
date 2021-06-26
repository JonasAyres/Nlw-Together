import { createContext, useEffect, useState } from "react";
import AuthContextModel from "../model/context/AuthContextModel";
import AuthContextPropsModel from "../model/context/AuthContextPropsModel";
import UserModel from "../model/UserModel";
import { firebase, auth } from "../services/firebase";

export const AuthContext = createContext({} as AuthContextModel);

export function AuthContextProvider(props: AuthContextPropsModel) {
    const [user, setUser] = useState<UserModel>();

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(user => {
            if (user) {
                if (!user.displayName || !user.photoURL) {
                    throw new Error('Missing information from Google Account.');
                }
                setUser({
                    id: user.uid,
                    name: user.displayName,
                    avatar: user.photoURL
                });
            }
        });
        return () => {
            unsubscribe();
        };
    }, []);

    async function signInWithGoogle() {
        const provider = new firebase.auth.GoogleAuthProvider();

        const result = await auth.signInWithPopup(provider);

        if (result.user) {
            const { displayName, photoURL, uid } = result.user;

            if (!displayName || !photoURL) {
                throw new Error('Missing information from Google Account.');
            }
            setUser({
                id: uid,
                name: displayName,
                avatar: photoURL
            });
        }
    }

    return (
        <AuthContext.Provider value={{ user, signInWithGoogle }}>
            {props.children}
        </AuthContext.Provider>
    );
}