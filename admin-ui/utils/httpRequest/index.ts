/**
 * 如果使用import语法需要配合moduleResolution
 * 否则ts只认当前目录和paths别名,不认node_modules
 */
import type { App } from "vue";
import axios, { type AxiosInstance, type AxiosRequestConfig } from "axios";
import { ElMessage } from "element-plus";
import type { httpOption } from "../../types/shims-http";
const requestHash = new Map();
/**
 * 重复请求 key
 * @param value 
 * @returns 
 */
function safeStringify(value: any) {
    try {
        return JSON.stringify(value ?? {});
    } catch (e) {
        return "";
    }
}
/**
 * 重复请求 key
 * @param config 
 * @returns 
 */
function buildRequestKey(config: AxiosRequestConfig) {
    const paramsKey = safeStringify(config.params || "");
    const dataKey = safeStringify(config.data || "");
    return `${config.method}${config.url}${paramsKey}${dataKey}`;
}

/**
 * 重复请求 key
 * @param config
 * @returns
 */
function getRequestKey(config: AxiosRequestConfig) {
    return (config as any).__requestKey ?? buildRequestKey(config);
}
/**
 * 防重锁
 * 多个接口同时401时只让第一个跳登录
 */
let authRedirecting = false;
/**
 * 防重锁
 * 多个接口同时401时只让第一个跳登录
 */
function handleAuthExpired(loginPath: string) {
    // slice目的是去掉路径 #/
    const from = location.hash.slice(1) || "/";
    if (from.startsWith(loginPath)) return;
    if (authRedirecting) return;
    authRedirecting = true;
    setTimeout(() => {
        authRedirecting = false;
    }, 1000);
    location.href = `${location.href.split("#")[0]}#${loginPath}?redirect=${encodeURIComponent(from)}`;
}
class HttpRequest {
    public version = '1.0.0';
    #axiosInstance: AxiosInstance;
    constructor(options: httpOption) {
        this.#axiosInstance = axios.create({
            baseURL: options.baseUrl,
            withCredentials: true,
            timeout: 15000// 超时
        });
        this.#axiosInstance.interceptors.request.use((config) => {
            try {
                const key = buildRequestKey(config);
                (config as any).__requestKey = key;
                if (requestHash.has(key)) {
                    // 取消当前请求
                    const controller = new AbortController();
                    /**
                     * controller.single:返回一个AbortSingle对象
                     */
                    config.signal = controller.signal;
                    controller.abort();
                    return Promise.reject({ success: false, message: '重复发起请求' });
                }
                requestHash.set(key, true);
                return config;
            }
            catch (error) {
                ElMessage({ message: '请求错误', type: 'error' });
                return Promise.reject(error);
            }
        });
        this.#axiosInstance.interceptors.response.use((response) => {
            console.log("响应拦截器", response);
            const { data, config } = response;
            const key = getRequestKey(config);
            requestHash.delete(key);
            if (!data || typeof data.code !== 'number') {
                ElMessage({ message: data?.message || '服务异常，请稍后重试', type: 'error' });
                return Promise.reject(data);
            }
            if (data.code === 0) {
                return Promise.resolve(data);
            }
            if (data.code === 401) {
                handleAuthExpired(options.loginPath);
                return Promise.reject(data);
            }
            ElMessage({ message: data.message || '请求失败', type: 'error' });
            return Promise.reject(data);
        }, (error) => {
            if (error.config) {
                const key = getRequestKey(error.config);
                requestHash.delete(key);
            }
            if (error.response?.status === 401 || error.response?.data?.code === 401) {
                handleAuthExpired(options.loginPath);
                return Promise.reject(error.response.data);
            }
            return Promise.reject(error);
        });
    }

    get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
        return this.#axiosInstance.get(url, config) as Promise<T>;
    }

    post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        return this.#axiosInstance.post(url, data, config) as Promise<T>;
    }
}

export default HttpRequest;

export const httpRequestInstall = (app: App, options: httpOption) => {
    app.provide('http', new HttpRequest(options));
    app.provide('BASE_URL', options.baseUrl);
    app.provide('UPLOAD_PATH', options.uploadPath);
}

