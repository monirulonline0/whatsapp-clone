import { DUMMY_USERS } from "../data/users";

export const userService = {
  getUserProfile: (userId: string) => {
    return DUMMY_USERS.find((user) => user.id === userId);
  },

  updateProfile: (data: any) => {
    console.log("Updating profile with:", data);
  },
};
