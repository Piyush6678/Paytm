"use client"
import {useBalance}  from "@repo/store"

export default  function Home() {
  // Upsert safely creates the user OR fetches them if they already exist!
  const balance =useBalance();
  return (
    <div>
      <h1>HELLO  {balance}</h1>
      <p>Your ID </p> 
    </div>
  );
}