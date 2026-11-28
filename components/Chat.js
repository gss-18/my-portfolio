import { useCallback, useEffect, useRef, useState } from "react";
import { chat } from "../data/site";

// A scripted "agent": shows the tool call, a typing indicator, then the answer.
export default function Chat() {
  const [msgs, setMsgs] = useState([]);
  const busy = useRef(false);
  const timers = useRef([]);
  const id = useRef(0);

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  const push = (m) => setMsgs((prev) => [...prev, { ...m, id: id.current++ }].slice(-6));

  const pending = useRef(null);
  const touched = useRef(false); // true once the visitor clicks a question

  const ask = useCallback((i) => {
    if (busy.current) {
      pending.current = i; // a click during an answer runs right after it
      return;
    }
    busy.current = true;
    const [q, replies] = chat[i];
    push({ k: "u", text: q });
    let d = 450;
    replies.forEach(([k, text]) => {
      if (k === "a") {
        const typingId = `typing-${id.current}`;
        later(() => push({ k: "a", typing: true, key: typingId }), d);
        later(() => setMsgs((prev) => prev.map((m) => (m.key === typingId ? { ...m, typing: false, text } : m))), d + 700);
        d += 1500;
      } else {
        later(() => push({ k, text }), d);
        d += 650;
      }
    });
    later(() => {
      busy.current = false;
      if (pending.current !== null) {
        const next = pending.current;
        pending.current = null;
        askRef.current(next);
      }
    }, d);
  }, []);
  const askRef = useRef(ask);
  askRef.current = ask;

  useEffect(() => {
    later(() => ask(0), 700);
    later(() => {
      if (!touched.current) ask(3); // skip the demo question once the visitor has clicked one
    }, 4300);
    return () => timers.current.forEach(clearTimeout);
  }, [ask]);

  return (
    <div className="chat">
      <div className="hd">
        <i /><i /><i />&nbsp; ask-trivikram · a tiny agent
      </div>
      <div className="msgs" aria-live="polite">
        {msgs.map((m) => (
          <div key={m.id} className={`m ${m.k}`}>
            {m.typing ? (
              <span className="dots" aria-label="typing"><b /><b /><b /></span>
            ) : (
              m.text
            )}
          </div>
        ))}
      </div>
      <div className="chips">
        {chat.map(([q], i) => (
          <button key={q} onClick={() => { touched.current = true; ask(i); }}>{q}</button>
        ))}
      </div>
    </div>
  );
}
