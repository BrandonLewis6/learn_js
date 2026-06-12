
import request from "@/utils/request";
import type { Login, User } from "@/types/api";

export default {
    login: (data: Login.LoginRequest) => request.post<Login.LoginResponse>('/v1/users/login', data, { showLoading: false, showError: false }),
    getUserInfo: () => request.get<User.UserItem>('/v1/users/getUserInfo'),
}

