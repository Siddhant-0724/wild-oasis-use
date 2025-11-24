import React from "react";
import { auth } from "../_lib/auth";
export const metadata = {
  title: "Account",
};
const Page = async() => {
  const session = await auth()
  return (
    <h2 className="font-semibold text-2xl text-accent-400 mb-7">
      Hello {session.user.name.split(" ").at(0)}
    </h2>
  );
};

export default Page;
