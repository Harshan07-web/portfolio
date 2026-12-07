import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { AppIcon } from "./Icons";

export const TASKBAR_HEIGHT = 44;
const SNAP_THRESHOLD = 12;
const MIN_WIDTH = 300;
const MIN_HEIGHT = 220;

function getInitialGeometry(app, cascadeIndex) {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1200;
  const vh = typeof window !== "undefined" ? window.innerHeight - TASKBAR_HEIGHT : 720;
  const preferred = app.defaultSize || { width: 500, height: 420 };
  const width = Math.min(preferred.width, Math.max(MIN_WIDTH, vw - 40));
  const height = Math.min(preferred.height, Math.max(MIN_HEIGHT, vh - 40));
  const step = (cascadeIndex % 6) * 26;
  const left = Math.max(16, Math.min(120 + step, vw - width - 16));
  const top = Math.max(16, Math.min(44 + step, vh - height - 16));
  return { size: { width, height }, pos: { top, left } };
}

export default function Window({
  app,
  z,
  cascadeIndex = 0,
  onClose,
  onFocus,
  onMinimize,
  children,
}) {
  const initial = useRef(getInitialGeometry(app, cascadeIndex));
  const [size, setSize] = useState(initial.current.size);
  const [pos, setPos] = useState(initial.current.pos);
  const [maximized, setMaximized] = useState(false);
  const [snapPreview, setSnapPreview] = useState(null);

  const dragging = useRef(false);
  const resizing = useRef(false);
  const pendingSnap = useRef(null);
  const startRef = useRef({ x: 0, y: 0, top: 0, left: 0, w: 0, h: 0 });

  useEffect(() => {
    const onResize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight - TASKBAR_HEIGHT;
      setPos((p) => ({
        top: Math.max(0, Math.min(p.top, Math.max(0, vh - 48))),
        left: Math.max(0, Math.min(p.left, Math.max(0, vw - 180))),
      }));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const applySnap = (side) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight - TASKBAR_HEIGHT;
    if (side === "top") {
      setMaximized(true);
      return;
    }
    setMaximized(false);
    if (side === "left") {
      setPos({ top: 0, left: 0 });
      setSize({ width: vw / 2, height: vh });
    } else if (side === "right") {
      setPos({ top: 0, left: vw / 2 });
      setSize({ width: vw / 2, height: vh });
    }
  };

  const startDrag = (e) => {
    if (maximized || e.button !== 0) return;
    onFocus();
    dragging.current = true;
    startRef.current = { x: e.clientX, y: e.clientY, top: pos.top, left: pos.left };

    const onMove = (ev) => {
      if (!dragging.current) return;
      const dx = ev.clientX - startRef.current.x;
      const dy = ev.clientY - startRef.current.y;
      const vw = window.innerWidth;
      const vh = window.innerHeight - TASKBAR_HEIGHT;
      setPos({
        top: Math.max(0, Math.min(startRef.current.top + dy, Math.max(0, vh - 44))),
        left: Math.max(-size.width + 160, Math.min(startRef.current.left + dx, vw - 160)),
      });

      let side = null;
      if (ev.clientX <= SNAP_THRESHOLD) side = "left";
      else if (ev.clientX >= vw - SNAP_THRESHOLD) side = "right";
      else if (ev.clientY <= SNAP_THRESHOLD) side = "top";
      pendingSnap.current = side;
      setSnapPreview(side);
    };

    const onUp = () => {
      dragging.current = false;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      if (pendingSnap.current) {
        applySnap(pendingSnap.current);
        pendingSnap.current = null;
      }
      setSnapPreview(null);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  const startResize = (e) => {
    if (maximized || e.button !== 0) return;
    e.stopPropagation();
    onFocus();
    resizing.current = true;
    startRef.current = { x: e.clientX, y: e.clientY, w: size.width, h: size.height };

    const onMove = (ev) => {
      if (!resizing.current) return;
      const dx = ev.clientX - startRef.current.x;
      const dy = ev.clientY - startRef.current.y;
      const maxW = window.innerWidth - pos.left;
      const maxH = window.innerHeight - TASKBAR_HEIGHT - pos.top;
      setSize({
        width: Math.min(maxW, Math.max(MIN_WIDTH, startRef.current.w + dx)),
        height: Math.min(maxH, Math.max(MIN_HEIGHT, startRef.current.h + dy)),
      });
    };
    const onUp = () => {
      resizing.current = false;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  const toggleMaximize = () => setMaximized((m) => !m);

  const style = maximized
    ? { top: 0, left: 0, width: "100%", height: `calc(100% - ${TASKBAR_HEIGHT}px)` }
    : { top: pos.top, left: pos.left, width: size.width, height: size.height };

  return (
    <>
      {snapPreview && (
        <div
          className="absolute bg-[#3E8ED9]/12 border border-[#3E8ED9]/45 pointer-events-none z-[200]"
          style={
            snapPreview === "top"
              ? { top: 0, left: 0, width: "100%", height: `calc(100% - ${TASKBAR_HEIGHT}px)` }
              : snapPreview === "left"
              ? { top: 0, left: 0, width: "50%", height: `calc(100% - ${TASKBAR_HEIGHT}px)` }
              : { top: 0, left: "50%", width: "50%", height: `calc(100% - ${TASKBAR_HEIGHT}px)` }
          }
        />
      )}
      <motion.div
        onMouseDown={onFocus}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.15 }}
        style={{ ...style, position: "absolute", zIndex: z }}
        className="bg-white border border-[#CFE3F2] flex flex-col shadow-xl rounded-lg overflow-hidden"
      >
        {/* Title bar */}
        <div
          onMouseDown={startDrag}
          onDoubleClick={toggleMaximize}
          className="flex items-center justify-between px-3 py-2 bg-[#E8F3FC] border-b border-[#CFE3F2] cursor-move shrink-0"
        >
          <span className="flex items-center gap-1.5 text-xs tracking-wide text-[#1F2E3B]">
            <AppIcon id={app.id} className="w-3.5 h-3.5 text-[#3E8ED9]" />
            {app.title}
          </span>
          <div className="flex gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onMinimize();
              }}
              className="w-3 h-3 rounded-full bg-[#D3E6F2] hover:bg-[#E8B84B] transition-colors"
              aria-label="Minimize"
              title="Minimize (Ctrl+M)"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleMaximize();
              }}
              className="w-3 h-3 rounded-full bg-[#D3E6F2] hover:bg-[#3E8ED9] transition-colors"
              aria-label="Maximize"
              title="Maximize"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="w-3 h-3 rounded-full bg-[#D3E6F2] hover:bg-[#C96A5A] transition-colors"
              aria-label="Close"
              title="Close (Esc)"
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-h-0 overflow-auto p-4 text-sm text-[#24384A]">
          {children}
        </div>

        {/* Resize handle */}
        {!maximized && (
          <div
            onMouseDown={startResize}
            className="absolute bottom-0 right-0 w-4 h-4 cursor-nwse-resize"
            title="Drag to resize"
          >
            <svg viewBox="0 0 12 12" className="w-3 h-3 text-[#7E97AC]/60 m-0.5">
              <path d="M11 5L5 11M11 9L9 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </div>
        )}
      </motion.div>
    </>
  );
}
