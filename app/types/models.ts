/**
 * 业务数据模型定义
 * 这里放置项目中的核心业务实体类型，需要时显式 import 使用
 */

/** 通用 API 响应结构 */
export interface ApiResponse<T = any> {
    code: number;
    message: string;
    data: T;
}

/** 用户基本信息 */
export interface User {
    id: number;
    username: string;
    nickname: string;
    level: string;
    avatarUrl: string | null;
}

export interface editUser {
    userInfo: User;
}

/** 用户注册请求 */
export interface RegisterData {
    username: string;
    password: string;
}

/** 用户登录请求 */
export interface LoginData {
    username: string;
    password: string;
}

/** 用户注册响应 */
export interface RegisterResult {
    token: string;
    userInfo: User;
}


/** 用户登录响应 */
export interface LoginResult {
    token: string;
    userInfo: User;
}


/** 卡片模块 */

/** 卡片 */
export interface Card {
    collectionId?: number | null | undefined,
    id: number,
    japaneseContent: string,
    reading: string,
    pitchAccent: string,
    partOfSpeech: string,
    chineseDefinition: string,
    wordAudioUrl: string
}
/** 例句 */
export interface Example {
    collectionId?: number | null | undefined,
    id: number,
    sentenceText: string,
    sentenceFurigana: string,
    translation: string,
    audioUrl: string
}
/** 标签 */
export interface Tag {
    id?: number | null,
    name: string
}
// 暂无
/** 卡片列表查询参数 */
export interface CardListQueryParams {
    keyword?: string;
    pageNum?: number;
    pageSize?: number;
    tagId?: number;
}

/** 卡片列表响应 */
export interface CardListResponse {
    total: number,
    list: Card[]
}
/** 标签列表响应 - API 直接返回 Tag 数组 */
export type TagListResponse = Tag[];

/** 卡片详细请求参数 */
export interface CardDetailQueryParams {
    id: number;
}
/** 卡片详细响应 */
export interface CardDetailResponse {
    card: Card,
    examples: Example[],
    tags: string[]
}


/** 分类模块 */

/** 分类 */
export interface Category {
    id?: number,
    categoryName: string,
    categoryType: string
}

/** 分类列表查询参数 */
export interface CategoryQueryParams {
    type: string;
}

/** 分类添加请求 */
export interface CategoryAddRequest {
    categoryName: string;
    categoryType: string;
}

/** 分类删除请求 */
export interface CategoryDeleteRequest {
    id: number | null | undefined;
}

/** 分类列表响应 (直接返回数组) */
export type CategoryListResponse = Category[];


/** 添加收藏模块 */

/** 单词收藏 */
export type WordFavorite = Card;
/** 例句收藏 */
export type ExampleFavorite = Example;
/** 收藏列表查询参数 */
export interface FavoriteListQueryParams {
    page: number;
    pageSize: number;
    categoryId?: number | null;
    keyword?: string;
}

/** 单词收藏列表响应 */
export interface WordFavoriteListResponse {
    total: number,
    list: WordFavorite[] // 使用更具语义的 WordFavorite
}

/** 例句收藏列表响应 */
export interface ExampleFavoriteListResponse {
    total: number,
    list: ExampleFavorite[] // 使用更具语义的 ExampleFavorite
}

/** 添加卡片收藏请求 */
export interface WordFavoriteAddRequest {
    cardId: number;
    categoryId?: number | null;
}

/** 添加例句收藏请求 */
export interface ExampleFavoriteAddRequest {
    exampleId: number;
    categoryId?: number | null;
}

/** 删除收藏请求 */
export interface FavoriteDeleteRequest {
    collectionId: number | null | undefined;
}

/** 笔记模块 */

/** 笔记 */
export interface Note {
    id?: number | null,
    title: string,
    content: string,
    userId?: number | null,
    categoryId?: number | null,
    cardId?: number | null
}

/** 获取笔记列表查询参数 */
export interface NoteListQueryParams {
    keyword?: string;
    categoryId?: number | null;
    pageNum?: number;
    pageSize?: number;
}

/** 获取笔记列表响应 */
export interface NoteListResponse {
    total: number,
    list: Note[]
}

/** 添加笔记请求 */
export interface NoteAddRequest {
    id?: number | null | undefined,
    title: string;
    content: string;
    categoryId?: number | null;
    cardId?: number | null;
}

/** 删除笔记请求 */
export interface NoteDeleteRequest {
    id: number | null | undefined;
}

/** 编辑笔记请求 */
export interface NoteEditRequest {
    id?: number | null;
    title: string;
    content: string;
    categoryId?: number | null;
    cardId?: number | null;
}

/** 日语听读模块 */

export interface ListenRead {
    id: number,
    title: string,
    content: string,
    audioUrl: string,
    videoUrl: string
    articleType: string
}

export interface ListenReadList {
    total: number,
    list: ListenRead[]
}

export interface ListenReadListQueryParams {
    pageNum?: number;
    pageSize?: number;
    articleType?: string;
}

/** 影子跟写模块 */
export interface ShadowWrite {
    id: number,
    japaneseText: string,
    japaneseFurigana: string,
    chineseTranslation: string,
    audioUrl: string,
    creatorId: number,
    creatorSource: number
}

export interface ShadowWriteList {
    total: number,
    list: ShadowWrite[]
}

export interface ShadowWriteListQueryParams {
    pageNum?: number;
    pageSize?: number;
    source?: string;
    shadowingMaterialType?: string;
}

export interface ShadowMaterialsAddRequest {
    file: File;
    data: {
        japaneseText: string;
        japaneseFurigana: string | undefined;
        chineseTranslation: string | undefined;
    }
}

export interface ShadowPracticeAddRequest {
    materialId: number;
    userText: string;
    durationSeconds: number;
}

export interface ShadowBestPracticeParams {
    materialId: number;
}

export interface ShadowBestPracticeRequest {
    id: number | null,
    score: number | null,
    durationSeconds: number | null
}


export interface ShadowPracticeAddResponse {
    score: number,
    diffResult: [
        {
            chr: string,
            status: string
        }
    ]
    time: number
}

export interface ShadowWriteHistory {
    id: number,
    score: number,
    durationSeconds: number,
    material: {
        id: number,
        japaneseText: string
    }
}
export interface ShadowWriteHistoryList {
    total: number,
    list: ShadowWriteHistory[]
}

export interface ShadowWriteHistoryQueryParams {
    pageNum?: number;
    pageSize?: number;
}


/** 翻译模块 */

// 翻译请求
export interface TranslateRequest {
    q: string,
    appKey: string,
    salt: string,
    from: string,
    to: string,
    sign: string,
    signType: string,
    curtime: string,
    vocabId?: string,
}

/** ai模块 */

//场景对话预设列表

export interface Scene {
    id: number | null,
    scenarioTitle: string,
    scenarioDescription: string,
}

export type SceneResponse = Scene[];
