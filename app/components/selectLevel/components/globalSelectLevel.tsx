import React, { useState, useEffect, useCallback } from 'react';
import { useLoginStore } from "@/store/useLoginStore";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router"

// Levels as specified by the user
const LEVELS = ["0基础", "N4N5", "N3", "N2", "N1"];

export const GlobalSelectLevel = React.memo(() => {
    const navigate = useNavigate();
    const level = useLoginStore((state) => state.level);
    const token = useLoginStore((state) => state.token); // Assuming token is available in store and indicates logged-in status
    const editUserInfo = useLoginStore((state) => state.editUserInfo);

    // Local loading state for the specific action in this component
    const isLoading = useLoginStore((state) => state.isLoading);

    const [open, setOpen] = useState(false);
    const [selectedLevel, setSelectedLevel] = useState<string>("");

    useEffect(() => {
        // If user is logged in (has token) but has no level set, show the dialog
        // We use a timeout to avoid synchronous state updates during render phase if strictly enforced,
        // though usually in useEffect it's fine. This also debounces slightly.
        const shouldOpen = !!token && !level;
        if (shouldOpen) {
            // eslint-disable-next-line
            setOpen(true);
        } else {
            // eslint-disable-next-line
            setOpen(false);
        }
    }, [token, level]);

    const handleLevelSelect = (value: string) => {
        setSelectedLevel(value);
    };

    const handleConfirm = useCallback(async () => {
        if (!selectedLevel) return;

        try {
            // User requested to only pass { level: "" }
            // modifying type to any to bypass strict User type requirement for partial update
            await editUserInfo({ level: selectedLevel } as any);
            setOpen(false);
        } catch (error) {
            console.error("Failed to update level:", error);
        }
    }, [selectedLevel, editUserInfo]);

    // Prevent closing by clicking outside if it's mandatory (usually initial setup is mandatory)
    // Adding onInteractOutside={(e) => e.preventDefault()} to DialogContent if needed.
    // For now, default behavior.


    if (!open) return null;

    return (
        <>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="sm:max-w-[425px]" onInteractOutside={(e) => e.preventDefault()}>
                    <DialogHeader>
                        <DialogTitle>请选择您的日语等级</DialogTitle>
                        <DialogDescription>
                            <span
                                className="cursor-pointer text-blue-500 hover:text-blue-600 hover:underline"
                                onClick={() => {
                                    navigate('/studyCatalog')
                                    setOpen(false);
                                }}
                            >
                                不太确定？前往学习目录页面根据测试结果选择您的日语等级吧
                            </span>
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid grid-cols-2 gap-4 py-4">
                        {LEVELS.map((lvl) => (
                            <Button
                                key={lvl}
                                variant={selectedLevel === lvl ? "default" : "outline"}
                                className="h-14 text-lg"
                                onClick={() => handleLevelSelect(lvl)}
                            >
                                {lvl}
                            </Button>
                        ))}
                    </div>
                    <DialogFooter>
                        <Button type="submit" onClick={handleConfirm} disabled={!selectedLevel || isLoading}>
                            {isLoading ? "保存中..." : "确定"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

        </>
    );
});


