import { useEffect, useRef } from 'react';

interface EditableTextProps {
  value: string;
  onChange: (next: string) => void;
  editMode: boolean;
  multiline?: boolean;
  placeholder?: string;
  className?: string;
  as?: 'h1' | 'h2' | 'p' | 'span' | 'div';
  ariaLabel?: string;
}

export function EditableText({
  value,
  onChange,
  editMode,
  multiline = false,
  placeholder = 'Click to type...',
  className = '',
  as: Tag = 'p',
  ariaLabel,
}: EditableTextProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (editMode && multiline && textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [value, editMode, multiline]);

  if (!editMode) {
    return <Tag className={className}>{value || placeholder}</Tag>;
  }

  if (multiline) {
    return (
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
        placeholder={placeholder}
        rows={1}
        aria-label={ariaLabel ?? placeholder}
        className={`w-full resize-none overflow-hidden rounded-[18px] border border-[#D1D3D6] bg-[#EAEBEC]/85 px-4 py-2 transition-colors hover:border-[#9EA3A8] focus:border-[#F2541B] focus:bg-[#F5F6F7] focus:outline-none ${className}`}
      />
    );
  }

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      placeholder={placeholder}
      aria-label={ariaLabel ?? placeholder}
      className={`w-full rounded-[18px] border border-[#D1D3D6] bg-[#EAEBEC]/85 px-4 py-1.5 transition-colors hover:border-[#9EA3A8] focus:border-[#F2541B] focus:bg-[#F5F6F7] focus:outline-none ${className}`}
    />
  );
}
