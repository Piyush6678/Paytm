"use client"

import { Appbar } from "@repo/ui/Appbar";

import { signIn, signOut, useSession } from "next-auth/react";

export default  function Home() {
  // Upsert safely creates the user OR fetches them if they already exist!
  const session =useSession();
  return (
    <div>
     <Appbar onSignin={signIn}  onSignout={signOut} user={session.data?.user}/>
    </div>
  );
}