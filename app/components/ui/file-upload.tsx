import * as React from "react";
import { useDropzone, type DropzoneOptions } from "react-dropzone";
import { CloudUpload, File as FileIcon, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface FileUploadProps extends React.HTMLAttributes<HTMLDivElement> {
    value?: File | null;
    onValueChange?: (file: File | null) => void;
    dropzoneOptions?: DropzoneOptions;
    accept?: Record<string, string[]>;
    maxSize?: number;
}

export function FileUpload({
    value,
    onValueChange,
    dropzoneOptions,
    className,
    accept = {
        "text/plain": [".txt", ".md"],
        "application/json": [".json"],
        // Add more types if needed
    },
    maxSize = 5 * 1024 * 1024, // 5MB default
    ...props
}: FileUploadProps) {
    const onDrop = React.useCallback(
        (acceptedFiles: File[]) => {
            if (acceptedFiles.length > 0) {
                onValueChange?.(acceptedFiles[0]);
            }
        },
        [onValueChange]
    );

    const { getRootProps, getInputProps, isDragActive, isDragReject, fileRejections } = useDropzone({
        onDrop,
        accept,
        maxSize,
        maxFiles: 1,
        multiple: false,
        ...dropzoneOptions,
    });

    const removeFile = (e: React.MouseEvent) => {
        e.stopPropagation();
        onValueChange?.(null);
    };

    return (
        <div className={cn("w-full", className)} {...props}>
            {!value ? (
                <div
                    {...getRootProps()}
                    className={cn(
                        "relative flex flex-col items-center justify-center w-full min-h-[150px] border-2 border-dashed rounded-lg cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                        isDragActive
                            ? "border-primary bg-primary/5"
                            : "border-muted-foreground/25 hover:bg-muted/50",
                        isDragReject && "border-destructive bg-destructive/5"
                    )}
                >
                    <input {...getInputProps()} />
                    <div className="flex flex-col items-center justify-center gap-2 p-4 text-center">
                        <div className="p-3 rounded-full bg-background border shadow-sm">
                            <CloudUpload className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <div className="flex flex-col gap-1">
                            <p className="text-sm font-medium text-muted-foreground">
                                {isDragActive ? (
                                    <span className="text-primary">松开以上传文件</span>
                                ) : (
                                    <>
                                        <span className="text-foreground hover:underline">点击上传</span>{" "}
                                        或拖拽文件到这里
                                    </>
                                )}
                            </p>
                            <p className="text-xs text-muted-foreground/70">
                                {/* 支持 .mp3, .wav, .m4a */}
                            </p>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="relative flex items-center p-4 border rounded-lg bg-background shadow-sm hover:bg-accent/5 transition-colors group">
                    <div className="flex items-center justify-center w-10 h-10 mr-4 rounded-full bg-primary/10 text-primary">
                        <FileIcon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate text-foreground">
                            {value.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {(value.size / 1024).toFixed(2)} KB
                        </p>
                    </div>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-destructive transition-colors"
                        onClick={removeFile}
                    >
                        <X className="w-4 h-4" />
                        <span className="sr-only">移除文件</span>
                    </Button>
                </div>
            )}

            {/* Error Message for Rejection */}
            {fileRejections.length > 0 && (
                <p className="text-xs text-destructive mt-2">
                    {fileRejections[0].errors[0].message === "File is larger than 5242880 bytes"
                        ? "文件大小不能超过 5MB"
                        : "文件格式不正确或超出大小限制"}
                </p>
            )}
        </div>
    );
}
