import { message } from 'antd';
import axios from 'axios';
import { showLoading, hideLoading } from './loading';
import storage from './storage';
import type { IConfig, Result } from '@/types/api';

const instance = axios.create({
    baseURL: '/api',
    timeout: 8000,
    timeoutErrorMessage: '请求超时，请稍后再试',
    withCredentials: true,
});

instance.interceptors.request.use(config => {
    if (config.showLoading) showLoading();
    const token = storage.get('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return { ...config };
}
    , error => {
        hideLoading();
        message.error(error.message || '请求失败，请稍后再试');
        return Promise.reject(error);
    })


instance.interceptors.response.use(
    response => {
        const data = response.data as Result;
        hideLoading();
        if (data.code === 500001) {
            message.error(data.msg);
            localStorage.removeItem('token');
            location.href = '/login';
        } else if (data.code !== 0) {
            if (response.config.showError) {
                message.error(data.msg);
                return Promise.reject(data);
            } else {
                return Promise.reject(data);
            }
        }
        response.data = data.data;
        return response;
    },
    error => {
        hideLoading();
        message.error(error.msg);
        return Promise.reject(error.msg);

    }
)

export default {
    get: async <T>(url: string, params?: object, options: IConfig = { showLoading: true, showError: true }) => {
        const res = await instance.get<T>(url, { params, ...options });
        return res.data as T;
    },
    post: async <T>(url: string, data?: object, options: IConfig = { showLoading: true, showError: true }): Promise<T> => {
        const res = await instance.post<T>(url, data, options);
        return res.data as T;
    },
}