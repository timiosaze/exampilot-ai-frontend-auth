import React from "react";
import { Form, Link, redirect, useLoaderData } from "react-router";
import { useEffect, useState } from "react";
import customFetch from "../../../utils/customFetch.js";
import { Button, Dropdown, DropdownItem } from "flowbite-react";
// import { logout } from "./logout.js";

const landing = () => {
  const [username, setUsername] = useState("");
  const logout = async () => {
    await customFetch.post("/auth/logout");
    window.location.href = "/";
  };
  useEffect(() => {
    customFetch
      .get("/user/current-user")
      .then((user) => {
        console.log(user.data.user.fullName);
        setUsername(user.data.user.fullName);
      })
      .catch((error) => setUsername(null));
  }, []);
  return (
    <section className="font-sans">
      <div className="flex h-screen justify-content items-center">
        <div className="m-auto text-center">
          <h1 className="font-bold lg:text-7xl text-4xl mb-4">Landing Page</h1>
          {username !== null ? (
            <div>
              <p>Welcome {username}</p>
              <form id="logout" action={logout}>
                <Button type="submit">Sign Out</Button>
              </form>
            </div>
          ) : (
            <div>
              <Link
                to="/login"
                className="p-3 border rounded-md bg-blue-400 text-white hover:bg-blue-600 transition-all text-sm font-medium me-4"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="p-3 bg-red-400 rounded-md border text-white hover:bg-red-600 transition-all text-sm font-medium ms-4"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
export default landing;
