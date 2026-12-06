// Interactive prompt. Enhancement only: every command also has a normal
// link/button path. All output is inserted with textContent, never innerHTML.

const PROMPT = "valeriya@kbtu:~$";
const LANG_ARGS = ["kk", "ru", "en"];

export function createTerminal(setLang, t) {
  const output = document.getElementById("term-output");
  const form = document.querySelector(".term-form");
  const input = document.getElementById("term-input");
  if (!output || !form || !input) return;

  const print = (text, cls = "") => {
    const p = document.createElement("p");
    p.className = "term-line" + (cls ? ` ${cls}` : "");
    p.textContent = text;
    output.appendChild(p);
    output.scrollTop = output.scrollHeight;
  };

  const printCommand = (cmd) => print(`${PROMPT} ${cmd}`, "term-echo");

  const commands = {
    help: () => print(t("terminal.helpOutput")),
    about: () => print(t("terminal.aboutOutput")),
    education: () => print(t("terminal.educationOutput")),
    interests: () => print(t("terminal.interestsOutput")),
    activities: () => print(t("terminal.activitiesOutput")),
    projects: () => print(t("terminal.projectsOutput")),
    plans: () => print(t("terminal.plansOutput")),
    contact: () => print(t("terminal.contactOutput")),
    clear: () => {
      output.textContent = "";
    },
  };

  const run = async (raw) => {
    const cmd = raw.trim();
    if (!cmd) return;
    printCommand(cmd);

    if (cmd === "lang" || cmd.startsWith("lang ")) {
      const arg = cmd.split(/\s+/)[1];
      if (LANG_ARGS.includes(arg)) {
        // Switch the whole page in place: <html lang>, title, meta description
        // and all data-i18n nodes are updated by setLang. No reload.
        await setLang(arg);
        print(t("terminal.langChanged"));
      } else {
        print(t("terminal.langUsage"), "term-error");
      }
      return;
    }

    const fn = commands[cmd];
    if (fn) {
      fn();
    } else {
      print(t("terminal.unknownCommand"), "term-error");
    }
  };

  // --- command history (ArrowUp / ArrowDown) ---

  const history = [];
  let histIndex = null;
  let draft = "";

  const remember = (cmd) => {
    if (history[history.length - 1] !== cmd) history.push(cmd);
    histIndex = null;
    draft = "";
  };

  const historyKeydown = (e) => {
    if (e.key === "ArrowUp") {
      if (history.length === 0) return;
      e.preventDefault();
      if (histIndex === null) {
        draft = input.value;
        histIndex = history.length - 1;
      } else {
        histIndex = Math.max(0, histIndex - 1);
      }
      input.value = history[histIndex];
    } else if (e.key === "ArrowDown") {
      if (histIndex === null) return;
      e.preventDefault();
      if (histIndex >= history.length - 1) {
        histIndex = null;
        input.value = draft;
      } else {
        histIndex += 1;
        input.value = history[histIndex];
      }
    }
  };

  // --- Tab autocomplete for command names (and lang arguments) ---

  const completeToken = (prefix) => {
    const matches = Object.keys(commands).filter((c) => c.startsWith(prefix));
    if (prefix === "lang" || "lang".startsWith(prefix)) matches.push("lang");
    return matches;
  };

  const longestCommonPrefix = (strings) => {
    let out = strings[0];
    for (const s of strings.slice(1)) {
      let i = 0;
      while (i < out.length && out[i] === s[i]) i += 1;
      out = out.slice(0, i);
    }
    return out;
  };

  const tabComplete = () => {
    const value = input.value;
    const head = value.replace(/\s+$/, "");
    const trailingSpace = /\s$/.test(value);

    // Completing the argument of "lang "
    if (trailingSpace || head.startsWith("lang ")) {
      const typed = trailingSpace ? "" : head.slice(5);
      const args = LANG_ARGS.filter((a) => a.startsWith(typed));
      if (args.length === 1) input.value = `lang ${args[0]} `;
      return;
    }

    if (head.includes(" ")) return; // unknown second word: nothing to complete
    if (!head) return;

    const matches = completeToken(head.toLowerCase());
    if (matches.length === 0) return;
    if (matches.length === 1) {
      input.value = `${matches[0]} `;
      return;
    }
    const common = longestCommonPrefix(matches);
    if (common.length > head.length) {
      input.value = common;
    } else {
      // Nothing to extend: show the available options instead of guessing.
      print(matches.sort().join("  "), "term-echo");
    }
  };

  const inputKeydown = (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      tabComplete();
    } else {
      historyKeydown(e);
    }
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = input.value;
    remember(value.trim());
    input.value = "";
    run(value);
    input.focus();
  });
  input.addEventListener("keydown", inputKeydown);

  // Greeting so the panel is not empty before first use.
  print(t("terminal.hint"));
}
