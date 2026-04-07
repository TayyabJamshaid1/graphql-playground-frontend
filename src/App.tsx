import React from "react";
import { gql } from "@apollo/client";
import { useLazyQuery, useMutation, useQuery } from "@apollo/client/react";
import { getUsers, saveUser } from "./graphql/query/query";

interface User {
  id: string;
  name: string;
  email: string;
}
interface UsersData {
  users: User[];
}

const App = () => {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [googleId, setGoogleId] = React.useState("");
  const [role, setRole] = React.useState("");
  const [avatar, setAvatar] = React.useState("");
  const [verified, setVerified] = React.useState(false);
  const [getAllUsers, { loading, error, data }] = useLazyQuery<UsersData>(
    gql(getUsers),
  );
  const [
    saveUserData,
    { loading: saving, error: saveError, data: responseAddUser },
  ] = useMutation(gql(saveUser));
  if (error) return <h1>Error Found {error?.message}</h1>;
  if (loading) return <h1>Loading...</h1>;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveUserData({
      variables: {
        name,
        email,
        password,
        googleId,
        role,
        avatar,
        verified,
      },
    })
      .then(() => {
        alert("User saved successfully!");
      })
      .catch((err) => {
        console.error("Error saving user:", err);
      });
  };
  console.log(data);

  return (
    <div>
      App
      {data?.users && data?.users.length > 0 ? (
        data?.users.map((user: User) => (
          <div key={user.id}>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
          </div>
        ))
      ) : (
        <h1>No users found</h1>
      )}
      <button onClick={() => getAllUsers()}>Get Users data</button>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 3,
        }}
      >
        <h1>Create User</h1>
        <input
          style={{ padding: 12, fontSize: 20 }}
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          style={{ padding: 12, fontSize: 20 }}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          style={{ padding: 12, fontSize: 20 }}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          style={{ padding: 12, fontSize: 20 }}
          type="text"
          placeholder="Google ID"
          value={googleId}
          onChange={(e) => setGoogleId(e.target.value)}
        />
        <input
          style={{ padding: 12, fontSize: 20 }}
          type="text"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />
        <input
          style={{ padding: 12, fontSize: 20 }}
          type="text"
          placeholder="Avatar URL"
          value={avatar}
          onChange={(e) => setAvatar(e.target.value)}
        />
        <label>
          Verified:
          <input
            style={{ padding: 12, fontSize: 20 }}
            type="checkbox"
            checked={verified}
            onChange={(e) => setVerified(e.target.checked)}
          />
        </label>
        <button type="submit" style={{ padding: 12, fontSize: 20 }}>
          Create User
        </button>
      </form>
    </div>
  );
};

export default App;
