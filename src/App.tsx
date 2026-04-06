import React from "react";
import { gql } from "@apollo/client";
import { useLazyQuery, useQuery } from "@apollo/client/react";
import { getUsers } from "./graphql/query/query";

interface User {
  id: string;
  name: string;
  email: string;
}
interface UsersData {
  users: User[];
}
const App = () => {
  const [getAllUsers, { loading, error, data }] = useLazyQuery<UsersData>(
    gql(getUsers),
  );
  console.log(loading, error);

  if (error) return <h1>Error Found {error?.message}</h1>;
  if (loading) return <h1>Loading...</h1>;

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
    </div>
  );
};

export default App;
