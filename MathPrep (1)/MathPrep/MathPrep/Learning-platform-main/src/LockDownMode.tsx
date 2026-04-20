import { useEffect } from "react";

export type LockdownExitReason =
  | "tab-change"
  | "fullscreen-exit"
  | "key-violation"
  | "copy"
  | "paste"
  | "window-blur";

interface LockdownModeProps {
  active: boolean;
  onExit?: (reason: LockdownExitReason) => void;
  endOnTabLeave?: boolean; // завершать при уходе со вкладки/сворачивании
}

const LockdownMode: React.FC<LockdownModeProps> = ({
  active,
  onExit,
  endOnTabLeave = true,
}) => {
  useEffect(() => {
    if (!active) return;

    // 1) Выход из fullscreen → сразу конец
    const onFullscreen = () => {
      if (!document.fullscreenElement) onExit?.("fullscreen-exit");
    };

    // 2) Вкладка стала неактивной
    const onVisibility = () => {
      if (document.visibilityState !== "visible" && endOnTabLeave) {
        onExit?.("tab-change");
      }
    };

    // 3) Сворачивание/потеря фокуса окна
    const onBlur = () => {
      if (endOnTabLeave) onExit?.("window-blur");
    };

    // 4) Клавиатура — опасные сочетания → сразу конец
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const ctrl = e.ctrlKey;
      const shift = e.shiftKey;

      // Esc: при FS всё равно выйдет до JS; завершим в onFullscreen
      if (k === "escape" || k === "esc") {
        e.preventDefault();
        return;
      }

      const blocked =
        (ctrl && ["r", "w", "t", "n", "p", "s", "u", "f", "l", "f4"].includes(k)) ||
        (ctrl && shift && ["i", "j", "c"].includes(k)) ||
        k === "f11" || k === "f12";

      if (blocked) {
        e.preventDefault();
        onExit?.("key-violation");
      }
    };

    // 5) Правая кнопка — просто блок (без окончания)
    const onContextMenu = (e: MouseEvent) => e.preventDefault();

    // 6) Копирование/вставка → конец; выделение — только блок
    const onCopy = (e: Event) => { e.preventDefault(); onExit?.("copy"); };
    const onPaste = (e: Event) => { e.preventDefault(); onExit?.("paste"); };
    const onSelectStart = (e: Event) => { e.preventDefault(); }; // блок без onExit

    // Навесить
    document.addEventListener("fullscreenchange", onFullscreen);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("blur", onBlur);

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("contextmenu", onContextMenu);

    document.addEventListener("copy", onCopy);
    document.addEventListener("paste", onPaste);
    document.addEventListener("selectstart", onSelectStart);

    return () => {
      document.removeEventListener("fullscreenchange", onFullscreen);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("blur", onBlur);

      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("contextmenu", onContextMenu);

      document.removeEventListener("copy", onCopy);
      document.removeEventListener("paste", onPaste);
      document.removeEventListener("selectstart", onSelectStart);
    };
  }, [active, onExit, endOnTabLeave]);

  return null;
};

export default LockdownMode;