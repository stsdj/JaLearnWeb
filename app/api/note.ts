import type { ApiResponse, Note, NoteListQueryParams, NoteListResponse, NoteAddRequest, NoteEditRequest, NoteDeleteRequest } from '@/types/models';

import axiosInstance from '@/services/service';

export const noteApi = {
    note: {
        getNoteList: (params: NoteListQueryParams) =>
            axiosInstance.get<unknown, ApiResponse<NoteListResponse>>(`/notes`, { params }),
        addNote: (data: NoteAddRequest) =>
            axiosInstance.post<unknown, ApiResponse<NoteAddRequest>>(`/notes`, data),
        editNote: (data: NoteEditRequest) =>
            axiosInstance.put<unknown, ApiResponse<NoteEditRequest>>(`/notes/${data.id}`, data),
        deleteNote: (data: NoteDeleteRequest) =>
            axiosInstance.delete<unknown, ApiResponse<{ id: number }>>(`/notes/${data.id}`),
        detailNote: (id: number | null) =>
            axiosInstance.get<unknown, ApiResponse<Note>>(`/notes/${id}`),
    },
}