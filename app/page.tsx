"use client"


import { Button } from "@/components/ui/button";
import NotesSidebar from "@/components/notes-siderbar";
import Header from "@/components/header";
import { useEffect, useState } from "react";
import {Note} from "@/lib/types";
import NoteView from "@/components/ui/note-view";
import NoteEditor from "@/components/ui/note-editor";
import EmptyState from "@/components/empty-state";
import {loadNotes, saveNotes} from "@/lib/storage";
import {Input} from "@/components/ui/input";




export default function Home() {
  const [notes, setNotes]= useState<Note []>([]);
  const [activeNote, setActiveNote]= useState<Note | null>(null);
  const [isEditing, setIsEditing] =useState(false);
  const [searchQuery,setSearchQuery]=useState("");

  useEffect(() => {
  const loaded = loadNotes();
  if (loaded && loaded.length > 0) {
    setNotes(loaded);
  }
}, []);

  useEffect(()=>{
     if (notes.length > 0) {
    saveNotes(notes);

     }

  },[notes]);
  

  const createNewNote=() =>{
    const newNote: Note ={
      id:Date.now().toString(),
      title:"New Note",
      content:"",
      createdAt:Date.now(),
    };
    setNotes([newNote, ...notes]);
    setActiveNote(newNote);
    setIsEditing(true);
  };

  const selectNote =(note:Note)=>{
    setActiveNote(note);
    setIsEditing(false);
  };

  const cancelEdit =()=>{
    setIsEditing(false);
  }

  const saveNote=(updateNote:Note)=>{
    setNotes(
      notes.map((note)=>(note.id === updateNote.id ? updateNote :note))
    );
    setActiveNote(updateNote);
    setIsEditing(false);
};

   const deleteNote =(id:string)=>{
    setNotes(notes.filter(note => note.id !==id));
    if(activeNote && activeNote.id ===id){
      setActiveNote(null);
      setIsEditing(false);
    }
   };

     const renderNoteContent =() =>{

      if(!activeNote && notes.length ===0){
        return (
          <EmptyState
          message="Create your first note to get started"
          buttonText="New Note"
          onButtonClick={createNewNote}/>
        );
      }

      if(activeNote && isEditing){
        return <NoteEditor note={activeNote} onSave={saveNote} onCancel={cancelEdit}/>;
      }
      if(activeNote){
        return <NoteView note={activeNote} onEdit={()=> setIsEditing(true)}/>;
      }
      return null;
     };

     const filteredNotes =notes.filter((note)=>
     note.title.toLowerCase().includes(searchQuery.toLocaleLowerCase())||
     note.content.toLowerCase().includes(searchQuery.toLocaleLowerCase()));

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header onNewNote={createNewNote} />
      <main  className="container mx-auto p-4 md:p-6 grid grid-cols-1 md:grid-cols-[280px_1fr] gap-6 flex-1">
        <div className="flex flex-col gap-4 w-full">

          <Input type="search" placeholder="Serach notes..." value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)} className="w-full"/>
          <NotesSidebar createNewNote={createNewNote} notes={filteredNotes} onSelectNote={selectNote} onDeleteNote={deleteNote} activeNoteId={activeNote?.id}/>
          </div>
        <div className="w-full bg-card rounded-lg border p-4 md:p-6 min-h-[500px]">{renderNoteContent()}</div>
      </main>
    </div>
  );
}
