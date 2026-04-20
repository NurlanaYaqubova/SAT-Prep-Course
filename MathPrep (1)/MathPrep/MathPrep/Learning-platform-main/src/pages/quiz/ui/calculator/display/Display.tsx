import styles from "./display.module.scss";
import { IoIosAdd, IoMdSettings } from "react-icons/io";
import { MdExpandMore } from "react-icons/md";
import { IoIosUndo } from "react-icons/io";

type DisplayProps = {
  lines: string[];
  activeIndex: number;
  results: string[];
  setLines: React.Dispatch<React.SetStateAction<string[]>>;
  setActiveIndex: React.Dispatch<React.SetStateAction<number>>;
};

const Display = ({
  lines,
  setActiveIndex,
  activeIndex,
  setLines,
  results,
}: DisplayProps) => {
  const formatDisplay = (line: string): string => {
    return line
      .replace(/sqrt\(/g, "√")
      .replace(/abs\(/g, "|") // если вводится вручную — преобразовать abs( → |
      .replace(/\)/g, "|") // закрывающая скобка превращается в |
      .replace(/\bpi\b/g, "π")
      .replace(/\^2/g, "²")
      .replace(/\^/g, "^") // пока оставим ^, позже можно сделать красивый верхний индекс
      .replace(/\*/g, "×")
      .replace(/\//g, "÷")
      .replace(/abs\(([^()]*)\)/g, "|$1|");
  };

  return (
    <div className={styles.display}>
      <div className={styles.display_header}>
        <button className={styles.display_header_add}>
          <IoIosAdd className={styles.icon} />
        </button>
        <div className={styles.display_header_center}>
          <IoIosUndo className={styles.icon__left} />
          <IoIosUndo className={styles.icon__right} />
        </div>
        <div className={styles.display_header_right}>
          <IoMdSettings className={styles.icon} />
          <MdExpandMore className={styles.icon} />
        </div>
      </div>
      <div className={styles.display_lines}>
        {lines.map((line, index) => {
          return (
            <div
              className={styles.display_lines_item}
              key={index}
              onClick={() => setActiveIndex(index)}
            >
              <div className={styles.display_lines_item_number}>
                {index + 1}
              </div>
              <div className={styles.display_lines_item_input}>
                <input
                  type="text"
                  value={formatDisplay(line)}
                  autoFocus={index === activeIndex}
                  onFocus={() => setActiveIndex(index)}
                  onChange={(e) => {
                    const value = e.target.value;

                    setLines((prevLines) => {
                      const updated = [...prevLines];
                      updated[index] = value;
                      return updated;
                    });
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Backspace") {
                      e.preventDefault();

                      setLines((prevLines) => {
                        const updated = [...prevLines];
                        let current = updated[index];

                        // Если строка заканчивается на sqrt( — удаляем сразу всё
                        if (current.endsWith("sqrt(")) {
                          updated[index] = current.slice(0, -5); // убираем 5 символов: 'sqrt('
                        } else {
                          updated[index] = current.slice(0, -1);
                        }

                        return updated;
                      });
                    }
                  }}
                />
                {results[index] && (
                  <div className={styles.display_lines_item_result}>
                    {results[index]}
                  </div>
                )}
              </div>
              <button
                className={styles.display_lines_item_clear}
                onClick={() => {
                  setLines((prev) => {
                    const updated = prev.filter((_, i) => i !== index);
                    return updated.length > 0 ? updated : [""];
                  });

                  setActiveIndex((prevIndex) => {
                    if (index < prevIndex) return prevIndex - 1;
                    if (index === prevIndex) {
                      return index === 0 ? 0 : index - 1;
                    }
                    return prevIndex;
                  });
                }}
              >
                ×
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Display;
