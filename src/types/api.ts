export interface Result<T = unknown> {
    code: number;
    msg: string;
    data: T;
}

export interface IConfig {
    showLoading?: boolean;
    showError?: boolean;
}

export namespace Login {
    export interface LoginRequest {
        userName: string;
        userPwd: string;
    }

    export interface LoginResponse {
        token: string;
    }
}

export namespace User {
    export interface UserItem {
        _id: string;
        userId: number;
        userName: string;
        userEmail: string;
        createId: number;
        deptId: string;
        deptName: string;
        role: number;
        roleList: string;
        state: number;
        userImg: string;
    }

}
