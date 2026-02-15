import React, { useState, useRef } from 'react';
import { Bold, Italic, Link, List, ListOrdered } from 'lucide-react';

const RichTextEditor = ({ value, onChange, height = '300px' }) => {
    const textareaRef = useRef(null);

    const insertTag = (openTag, closeTag) => {
        const textarea = textareaRef.current;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const selectedText = value.substring(start, end);
        const newText = value.substring(0, start) + openTag + selectedText + closeTag + value.substring(end);
        onChange(newText);

        // Restore cursor position
        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(start + openTag.length, end + openTag.length);
        }, 0);
    };

    const addLink = () => {
        const url = prompt('Enter URL:');
        if (url) {
            const textarea = textareaRef.current;
            const start = textarea.selectionStart;
            const end = textarea.selectionEnd;
            const selectedText = value.substring(start, end) || 'Link text';
            const linkTag = `<a href="${url}" target="_blank">${selectedText}</a>`;
            const newText = value.substring(0, start) + linkTag + value.substring(end);
            onChange(newText);
        }
    };

    return (
        <div className="border border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden">
            {/* Toolbar */}
            <div className="bg-gray-100 dark:bg-gray-800 border-b border-gray-300 dark:border-gray-700 p-2 flex gap-2 flex-wrap">
                <button
                    type="button"
                    onClick={() => insertTag('<strong>', '</strong>')}
                    className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
                    title="Bold"
                >
                    <Bold className="w-4 h-4" />
                </button>
                <button
                    type="button"
                    onClick={() => insertTag('<em>', '</em>')}
                    className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
                    title="Italic"
                >
                    <Italic className="w-4 h-4" />
                </button>
                <button
                    type="button"
                    onClick={() => insertTag('<h2>', '</h2>')}
                    className="px-3 py-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors text-sm font-bold"
                    title="Heading 2"
                >
                    H2
                </button>
                <button
                    type="button"
                    onClick={() => insertTag('<h3>', '</h3>')}
                    className="px-3 py-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors text-sm font-bold"
                    title="Heading 3"
                >
                    H3
                </button>
                <button
                    type="button"
                    onClick={() => insertTag('<ul><li>', '</li></ul>')}
                    className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
                    title="Bullet List"
                >
                    <List className="w-4 h-4" />
                </button>
                <button
                    type="button"
                    onClick={() => insertTag('<ol><li>', '</li></ol>')}
                    className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
                    title="Numbered List"
                >
                    <ListOrdered className="w-4 h-4" />
                </button>
                <button
                    type="button"
                    onClick={addLink}
                    className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
                    title="Add Link"
                >
                    <Link className="w-4 h-4" />
                </button>
                <button
                    type="button"
                    onClick={() => insertTag('<span style="color: red;">', '</span>')}
                    className="px-3 py-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors text-sm"
                    title="Red Color"
                >
                    <span className="text-red-600 font-bold">A</span>
                </button>
                <button
                    type="button"
                    onClick={() => insertTag('<span style="color: blue;">', '</span>')}
                    className="px-3 py-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors text-sm"
                    title="Blue Color"
                >
                    <span className="text-blue-600 font-bold">A</span>
                </button>
                <button
                    type="button"
                    onClick={() => insertTag('<span style="font-size: 20px;">', '</span>')}
                    className="px-3 py-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors text-sm font-bold"
                    title="Large Text"
                >
                    A+
                </button>
            </div>

            {/* Editor */}
            <textarea
                ref={textareaRef}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full p-4 bg-white dark:bg-gray-900 text-gray-900 dark:text-white outline-none resize-none font-mono text-sm"
                style={{ height }}
                placeholder="Write your content here... Use the toolbar buttons to add HTML formatting."
            />
        </div>
    );
};

export default RichTextEditor;
