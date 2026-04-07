export const getUsers=`#graphql
query ExampleQuery{
 users {
  name
  email
 }
}
`

export const saveUser=`#graphql
mutation MyMutation($name: String!, $password: String!, $email: String!, $googleId: String!, $role: String!, $avatar: String!, $verified: Boolean!){
  createNewUser(name: $name, password: $password, email: $email, googleId: $googleId, role: $role, avatar: $avatar, verified: $verified) {
    _id
    name
    email
    role
    verified
    avatar
    createdAt
    updatedAt
  }
}


`