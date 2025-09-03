import React, { useState } from "react";
import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import auth from "../../firebase/firebase";

const PagesToRead = () => {
  const [user, setUser] = useState(null);
  const provider = new GoogleAuthProvider();

  const handleSingInButton = () => {
    signInWithPopup(auth, provider)
      .then((result) => {
        setUser(result.user);
        console.log(result);
      })
      .catch((error) => {
        console.log("ERROR:", error);
      });
  };

  const handleSinUp = () => {
    signOut(auth)
      .then(() => {
        setUser(null);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div>
      <div className="py-20 container-2">
        <button
          onClick={handleSingInButton}
          className="px-6 py-2 bg-primary rounded-4xl"
        >
          Sing In
        </button>
        <button
          onClick={handleSinUp}
          className="px-6 py-2 bg-primary rounded-4xl"
        >
          Sin UP
        </button>
        <div className="">{user && <p>{user.displayName}</p>}</div>
      </div>
    </div>
  );
};

export default PagesToRead;
