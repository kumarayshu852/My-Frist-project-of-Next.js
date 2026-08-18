import React from "react";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";
import { ModeToggle } from "./mode-toggle";

interface HeaderProps {
    onNewNote: ()=> void;
}

export default function Header({onNewNote}: HeaderProps){
    return (
    <header className="border-b bg-background px-6 py-4">
        <div className="container mx-auto flex items-center justify-between gap-4">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">Browser Notes</h1>
            <Button  onClick={onNewNote} className="flex items-center gap-1 cursor-pointer">
                <Plus className="h-4 w-4 mr-2"/> New Note
            </Button>
             <div className="flex items-center gap-10">
            <ModeToggle/>
        </div>
        </div>
        
    </header>
    );
}