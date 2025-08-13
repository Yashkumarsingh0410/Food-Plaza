import { createContext } from "react";

const UserContext = createContext({
	user: { name: "Yashkumarsing", email: "Yashkumarsing@example.com" },
});
export default UserContext;
UserContext.displayName = "UserContext";
