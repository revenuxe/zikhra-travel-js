"use client";

import { useId, useRef, useState } from "react";
import * as Popover from "@radix-ui/react-popover";
import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

type Props = {
  name: string; label: string; value: string; options: readonly string[];
  onChange: (value: string) => void; placeholder?: string; allowCustom?: boolean;
};

export default function EssentialSelect({ name, label, value, options, onChange, placeholder = "Choose an option", allowCustom = false }: Props) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const mobile = useIsMobile();
  const id = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const setOpened = (next: boolean) => { setOpen(next); if (next) setSearch(""); };
  const choose = (option: string) => { onChange(option); setOpen(false); };
  const custom = search.trim().slice(0, name === "destination" ? 150 : 120);
  const canUseCustom = allowCustom && custom && !options.some(option => option.toLowerCase() === custom.toLowerCase());
  const trigger = <button ref={triggerRef} id={id} type="button" className="te-select-trigger" role="combobox" aria-haspopup="dialog" aria-expanded={open} aria-controls={`${id}-popup`} aria-labelledby={`${id}-label`}><span className={value ? "" : "is-placeholder"}>{value || placeholder}</span><ChevronDown size={17} aria-hidden="true"/></button>;
  const picker = <Command className="te-select-command" label={`Search ${label.toLowerCase()}`}>
    <div className="te-select-search"><Search size={18} aria-hidden="true"/><Command.Input ref={inputRef} value={search} onValueChange={setSearch} placeholder={allowCustom ? "Search or type your city / airport" : "Search options..."} aria-label={`Search ${label.toLowerCase()}`} autoComplete="off" autoCorrect="off" spellCheck={false}/>{search && <button type="button" aria-label="Clear search" onClick={() => { setSearch(""); inputRef.current?.focus(); }}><X size={16}/></button>}</div>
    <Command.List className="te-select-list" aria-label={label}>
      <Command.Empty className="te-select-empty">{allowCustom ? "Choose your entered location below." : "No matches. Try a different spelling."}</Command.Empty>
      {canUseCustom && <Command.Item className="te-select-option te-select-custom" value={custom} onSelect={() => choose(custom)}><span>Use <strong>{custom}</strong></span><Check size={17}/></Command.Item>}
      <Command.Group>{options.map(option => <Command.Item className="te-select-option" key={option} value={option} onSelect={() => choose(option)}><span>{option}</span>{value === option && <Check size={17} aria-hidden="true"/>}</Command.Item>)}</Command.Group>
    </Command.List>
    <div className="te-select-hint">{allowCustom ? "Can't see your airport? Type any city or airport code." : `${options.length} options. Type to find yours.`}</div>
  </Command>;
  return <div className="te-field"><span id={`${id}-label`}>{label}</span><input type="hidden" name={name} value={value}/>{mobile ? <Dialog.Root open={open} onOpenChange={setOpened}>
    <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
    <Dialog.Portal><Dialog.Overlay className="te-select-overlay"/><Dialog.Content id={`${id}-popup`} className="te-select-surface te-select-sheet" onOpenAutoFocus={event => { event.preventDefault(); }} onCloseAutoFocus={event => { event.preventDefault(); triggerRef.current?.focus(); }}>
      <div className="te-sheet-handle" aria-hidden="true"/><div className="te-select-title"><Dialog.Title>{label}</Dialog.Title><Dialog.Close className="te-select-close" aria-label="Close options"><X size={19}/></Dialog.Close></div><Dialog.Description className="te-select-description">Search the list, then tap an option to select it.</Dialog.Description>{picker}
    </Dialog.Content></Dialog.Portal>
  </Dialog.Root> : <Popover.Root open={open} onOpenChange={setOpened}>
    <Popover.Trigger asChild>{trigger}</Popover.Trigger>
    <Popover.Portal><Popover.Content id={`${id}-popup`} className="te-select-surface te-select-popover" align="start" sideOffset={8} collisionPadding={16} onOpenAutoFocus={event => { event.preventDefault(); inputRef.current?.focus(); }} aria-label={label}>
      <div className="te-select-title"><strong>{label}</strong><Popover.Close className="te-select-close" aria-label="Close options"><X size={17}/></Popover.Close></div>{picker}
    </Popover.Content></Popover.Portal>
  </Popover.Root>}</div>;
}
