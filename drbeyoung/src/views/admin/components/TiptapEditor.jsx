import { useEffect, useRef } from "react";
import { RichTextEditor, Link } from "@mantine/tiptap";
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import Image from "@tiptap/extension-image";

import { useSelector, useDispatch } from "react-redux";
import { setContent } from "../../../store/slices/editorSlice";
import { IconPhoto } from "@tabler/icons-react";
import { Button } from "@mantine/core";

const serverUrl = import.meta.env.VITE_SERVER_URL;

export default function TiptapEditor() {
  const content = useSelector((state) => state.editor.content);
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Link,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Image.configure({
        inline: true,
        allowBase64: true,
        HTMLAttributes: {
          class: "editor-image",
        },
      }),
    ],
    content,
  });

  useEffect(() => {
    if (editor) {
      editor.on("update", () => {
        const jsonContent = editor.getJSON();
        // const jsonContent = editor.getHTML();
        dispatch(setContent(jsonContent));
      });
    }
  }, [editor, dispatch]);

  const handleImageUpload = async (file) => {
    if (!file) return;

    // Show loading state
    const loadingImageUrl =
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTMuMDkgOC4yNkwyMCA5TDEzLjA5IDE1Ljc0TDEyIDIyTDEwLjkxIDE1Ljc0TDQgOUwxMC45MSA4LjI2TDEyIDJaIiBmaWxsPSIjOTk5Ii8+Cjwvc3ZnPg==";

    if (editor) {
      editor.chain().focus().setImage({ src: loadingImageUrl }).run();
    }

    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch(`${serverUrl}/api/upload/image`, {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        // Replace loading image with actual uploaded image
        if (editor) {
          // Find and replace the loading image
          const { state } = editor;
          const { doc } = state;
          let imagePos = null;

          doc.descendants((node, pos) => {
            if (
              node.type.name === "image" &&
              node.attrs.src === loadingImageUrl
            ) {
              imagePos = pos;
              return false;
            }
          });

          if (imagePos !== null) {
            editor
              .chain()
              .focus()
              .setTextSelection(imagePos)
              .setImage({ src: data.url })
              .run();
          } else {
            // If loading image not found, just add new image
            editor.chain().focus().setImage({ src: data.url }).run();
          }
        }
      } else {
        // Remove loading image on error
        if (editor) {
          const { state } = editor;
          const { doc } = state;

          doc.descendants((node, pos) => {
            if (
              node.type.name === "image" &&
              node.attrs.src === loadingImageUrl
            ) {
              editor
                .chain()
                .focus()
                .setTextSelection(pos)
                .deleteSelection()
                .run();
              return false;
            }
          });
        }

        alert(`Upload failed: ${data.message}`);
      }
    } catch (error) {
      console.error("Upload error:", error);

      // Remove loading image on error
      if (editor) {
        const { state } = editor;
        const { doc } = state;

        doc.descendants((node, pos) => {
          if (
            node.type.name === "image" &&
            node.attrs.src === loadingImageUrl
          ) {
            editor
              .chain()
              .focus()
              .setTextSelection(pos)
              .deleteSelection()
              .run();
            return false;
          }
        });
      }

      alert("Upload failed. Please try again.");
    }
  };

  const triggerImageUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImageUpload(file);
      // Reset file input
      e.target.value = "";
    }
  };

  return (
    <>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        style={{ display: "none" }}
      />

      <RichTextEditor editor={editor}>
        <RichTextEditor.Toolbar sticky stickyOffset="var(--docs-header-height)">
          <RichTextEditor.ControlsGroup>
            <RichTextEditor.Bold />
            <RichTextEditor.Italic />
            <RichTextEditor.Underline />
            <RichTextEditor.Strikethrough />
            <RichTextEditor.ClearFormatting />
            {/* <RichTextEditor.Highlight /> */}
            <RichTextEditor.Code />
          </RichTextEditor.ControlsGroup>

          <RichTextEditor.ControlsGroup>
            <RichTextEditor.H1 />
            <RichTextEditor.H2 />
            <RichTextEditor.H3 />
            <RichTextEditor.H4 />
          </RichTextEditor.ControlsGroup>

          <RichTextEditor.ControlsGroup>
            <RichTextEditor.Blockquote />
            <RichTextEditor.Hr />
            <RichTextEditor.BulletList />
            <RichTextEditor.OrderedList />
            {/* <RichTextEditor.Subscript />
          <RichTextEditor.Superscript /> */}
          </RichTextEditor.ControlsGroup>

          <RichTextEditor.ControlsGroup>
            <RichTextEditor.Link />
            <RichTextEditor.Unlink />
          </RichTextEditor.ControlsGroup>

          <RichTextEditor.ControlsGroup>
            <RichTextEditor.AlignLeft />
            <RichTextEditor.AlignCenter />
            <RichTextEditor.AlignJustify />
            <RichTextEditor.AlignRight />
          </RichTextEditor.ControlsGroup>

          <RichTextEditor.ControlsGroup>
            <Button
              variant="default"
              size="xs"
              onClick={triggerImageUpload}
              leftSection={<IconPhoto size={16} />}
            >
              Image
            </Button>
          </RichTextEditor.ControlsGroup>

          <RichTextEditor.ControlsGroup>
            <RichTextEditor.Undo />
            <RichTextEditor.Redo />
          </RichTextEditor.ControlsGroup>
        </RichTextEditor.Toolbar>

        <RichTextEditor.Content />
      </RichTextEditor>
    </>
  );
}
