/**
 * 全局类型定义
 * 这里放置项目中通用的、无需 import 的基础类型
 */

/** API 统一响应格式 */
declare interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
}

/** 分页响应数据结构 */
declare interface PaginatedData<T> {
  list: T[];
  total: number;
  page?: number;
  pageSize?: number;
}

/** 分页请求参数 */
declare interface PaginationParams {
  page?: number;
  pageSize?: number;
}

/** 通用函数类型 */
declare type Fn = () => void;
declare type AnyFn = (...args: any[]) => any;

/** 可空类型 */
declare type Nullable<T> = T | null;

/** 可选类型 */
declare type Optional<T> = T | undefined;

/** 记录类型（字符串键值对） */
declare type RecordAny = Record<string, any>;
