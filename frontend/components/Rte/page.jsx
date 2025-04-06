'use client'
import React, {useEffect} from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Menu from "./menu-bar";
import Highlight from '@tiptap/extension-highlight'
import TextAlign from '@tiptap/extension-text-align'


function Rte({ editorContent, setEditorContent }) {
  const editor = useEditor({
    extensions: [
        StarterKit.configure({
            bulletList:{
                HTMLAttributes:{
                    class: "list-disc ml-3"
                }
            },
            orderedList:{
                HTMLAttributes: {
                  class: 'list-decimal ml-3',
                },
            },
        }),
        TextAlign.configure({
            types: ['heading', 'paragraph'],
          }),
        Highlight,
    ],
    content: editorContent,
    editorProps:{
        attributes:{
            class: "min-h-[20vh] border rounded-md py-2 px-3 bg-slate-50"
        },
    },
    onUpdate: ({ editor }) => {
        setEditorContent(editor.getHTML()); 
    }
  });

  useEffect(() => {
    return () => {
      editor?.destroy();
    };
  }, [editor]);

  if (!editor) return <p>Loading editor...</p>;

  return(
    <div>
        <Menu editor={editor}/>
        <EditorContent editor={editor} />
    </div>
  );
}

export default Rte;
