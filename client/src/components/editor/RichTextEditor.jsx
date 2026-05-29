import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import Table from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import EditorToolbar from "./EditorToolbar.jsx";

export default function RichTextEditor({ content, onChange }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Image,
      Link.configure({ openOnClick: false, autolink: true }),
      Placeholder.configure({ placeholder: "Start writing. Use the toolbar for formatting." }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Table.configure({ resizable: true }),
      TableRow,
      TableHeader,
      TableCell
    ],
    content,
    editorProps: { attributes: { class: "prose prose-slate prose-lg max-w-none min-h-[620px] px-8 py-7 focus:outline-none" } },
    onUpdate({ editor }) {
      onChange({ json: editor.getJSON(), html: editor.getHTML(), text: editor.getText() });
    }
  }, [content?._id]);

  return <div className="overflow-hidden rounded-3xl border bg-white shadow-sm"><EditorToolbar editor={editor} /><EditorContent editor={editor} /></div>;
}
