import { AlignCenter, AlignLeft, AlignRight, Bold, Code, Heading1, Heading2, ImageIcon, Italic, Link as LinkIcon, List, ListOrdered, Quote, Redo, TableIcon, Undo } from "lucide-react";
import toast from "react-hot-toast";
import { uploadImage } from "../../api/upload.api";

const ToolButton = ({ active, onClick, children, title }) => (
  <button title={title} type="button" onClick={onClick} className={`rounded-lg p-2 hover:bg-slate-100 ${active ? "bg-slate-200" : ""}`}>{children}</button>
);

export default function EditorToolbar({ editor }) {
  if (!editor) return null;

  const setLink = () => {
    const url = window.prompt("Paste URL");
    if (url) editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  const pickImage = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const url = await uploadImage(file);
      editor.chain().focus().setImage({ src: url }).run();
      toast.success("Image inserted");
    } catch (error) {
      toast.error(error.response?.data?.message || "Image upload failed. Check Cloudinary env variables.");
    }
  };

  return (
    <div className="sticky top-0 z-20 flex flex-wrap items-center gap-1 border-b bg-white p-3">
      <ToolButton title="Bold" active={editor.isActive("bold")} onClick={() => editor.chain().focus().toggleBold().run()}><Bold size={18} /></ToolButton>
      <ToolButton title="Italic" active={editor.isActive("italic")} onClick={() => editor.chain().focus().toggleItalic().run()}><Italic size={18} /></ToolButton>
      <ToolButton title="H1" active={editor.isActive("heading", { level: 1 })} onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}><Heading1 size={18} /></ToolButton>
      <ToolButton title="H2" active={editor.isActive("heading", { level: 2 })} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}><Heading2 size={18} /></ToolButton>
      <ToolButton title="Bullet list" onClick={() => editor.chain().focus().toggleBulletList().run()}><List size={18} /></ToolButton>
      <ToolButton title="Ordered list" onClick={() => editor.chain().focus().toggleOrderedList().run()}><ListOrdered size={18} /></ToolButton>
      <ToolButton title="Quote" onClick={() => editor.chain().focus().toggleBlockquote().run()}><Quote size={18} /></ToolButton>
      <ToolButton title="Code block" onClick={() => editor.chain().focus().toggleCodeBlock().run()}><Code size={18} /></ToolButton>
      <ToolButton title="Link" onClick={setLink}><LinkIcon size={18} /></ToolButton>
      <ToolButton title="Align left" onClick={() => editor.chain().focus().setTextAlign("left").run()}><AlignLeft size={18} /></ToolButton>
      <ToolButton title="Align center" onClick={() => editor.chain().focus().setTextAlign("center").run()}><AlignCenter size={18} /></ToolButton>
      <ToolButton title="Align right" onClick={() => editor.chain().focus().setTextAlign("right").run()}><AlignRight size={18} /></ToolButton>
      <ToolButton title="Table" onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}><TableIcon size={18} /></ToolButton>
      <label className="cursor-pointer rounded-lg p-2 hover:bg-slate-100" title="Upload image"><ImageIcon size={18} /><input type="file" accept="image/*" onChange={pickImage} className="hidden" /></label>
      <ToolButton title="Undo" onClick={() => editor.chain().focus().undo().run()}><Undo size={18} /></ToolButton>
      <ToolButton title="Redo" onClick={() => editor.chain().focus().redo().run()}><Redo size={18} /></ToolButton>
    </div>
  );
}
