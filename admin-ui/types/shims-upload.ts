export interface FileObject {
    name: string;
    url: string;
    size: number;
    time: string;
    width: number;
    height: number;
}

export interface UploadData {
    url: string;
    name: string;
    size: number;
}

export interface ApiResponse<T> {
    code: number;
    message: string;
    data: T;
}